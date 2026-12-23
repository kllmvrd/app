"""python3 stage-3/import-products.py FoodData_Central_sr_legacy_food_csv_2018-04.zip"""
import csv
import io
import json
import sys
import zipfile
from pathlib import Path

here = Path(__file__).resolve().parent
app = here.parent / 'stage-2' / 'foodform'
archive = zipfile.ZipFile(sys.argv[1])

def rows(name):
    entry, = [n for n in archive.namelist() if Path(n).name == name+'.csv']
    with archive.open(entry) as binary:
        yield from csv.DictReader(io.TextIOWrapper(binary, encoding='utf-8-sig'))

ndb = {int(r['NDB_number']): int(r['fdc_id']) for r in rows('sr_legacy_food')}
descriptions = {int(r['fdc_id']):r['description'] for r in rows('food')}
items = {}
for line in (here/'products-ru.txt').read_text(encoding='utf-8').splitlines():
    if line.startswith('#'):
        category = line[1:]
        continue
    number, text = line.split(' ',1)
    name, _, aliases = text.partition('|')
    fdc = ndb[int(number)]
    if fdc in items:
        raise ValueError(name)
    items[fdc] = dict(fdc=fdc, name=name, category=category, aliases=aliases, values={})

nutrients = ['1008','1003','1004','1005']
for r in rows('food_nutrient'):
    key, code = int(r['fdc_id']), r['nutrient_id']
    if key in items and code in nutrients:
        items[key]['values'][code] = float(r['amount'])
for item in items.values():
    values = item.pop('values')
    if set(values)!=set(nutrients):
        raise ValueError((item,values))
    item['macros'] = [values[code] for code in nutrients]
# The first six positions are referenced by photos and existing saved recipes.
assert list(items)[:6]==[170457,171705,169387,173414,171287,175167]
out = ['// USDA FoodData Central SR Legacy. Append only. Indices persist in saved recipes.',
       'const foodformProducts = [']
docs = ['# Справочник Foodform','',
        'Источник — [USDA FoodData Central, SR Legacy](https://fdc.nal.usda.gov/download-datasets/). '+
        'Все значения приведены на 100 г съедобной части. Сухие и готовые продукты считаются отдельными позициями. '+
        'Для конкретной марки можно ввести данные с упаковки. В блюдах каталога для одного крупного яйца принято 50 г без скорлупы.','',
        '| Продукт | Группа | Ккал | Б, г | Ж, г | У, г | Запись USDA |',
        '|---|---|---:|---:|---:|---:|---|']
for key,r in items.items():
    out.append('  '+json.dumps(r,ensure_ascii=False)+',')
    fields=[r['name'],r['category'],*[f'{v:g}'.replace('.',',') for v in r['macros']],
            f"[{key}](https://fdc.nal.usda.gov/food-details/{key}/nutrients)"]
    docs.append('| '+' | '.join(fields)+' |')
out.append('];')
(app/'products.js').write_text('\n'.join(out)+'\n',encoding='utf-8')
(here/'products.md').write_text('\n'.join(docs)+'\n',encoding='utf-8')
print(len(items), len({r['category'] for r in items.values()}))
