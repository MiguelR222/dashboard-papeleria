import json
from datetime import datetime

# Leer el archivo JSON original
with open('ventas.json', 'r', encoding='utf-8') as f:
    data = json.load(f)

# Transformar el formato de fecha
for item in data:
    fecha_original = item['fecha']
    fecha_nueva = datetime.strptime(fecha_original, '%Y-%m-%d').strftime('%m/%d/%y')
    item['fecha'] = fecha_nueva

# Guardar el JSON modificado
with open('datos_formato_cambiado.json', 'w', encoding='utf-8') as f:
    json.dump(data, f, ensure_ascii=False, indent=2)

print("Fechas convertidas a mm/dd/yy y archivo guardado como 'datos_formato_cambiado.json'.")

