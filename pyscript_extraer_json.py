import pandas as pd

# Ruta a tu archivo CSV
file_path = "inventario_papeleria.csv"  # cámbialo por la ruta real

# Leer el CSV con el encoding correcto (si falla con utf-8 prueba con latin1)
df = pd.read_csv(file_path, encoding="latin1")

# Convertir a lista de diccionarios en el formato que pediste
json_data = df.to_dict(orient="records")

# Guardar a un archivo JSON
import json
with open("inventario_papeleria.json", "w", encoding="utf-8") as f:
    json.dump(json_data, f, ensure_ascii=False, indent=2)

print("✅ Archivo inventario_papeleria.json creado con éxito")
