// Datos embebidos desde CSV (ejemplo reducido)
const ventas = [
  {
    "fecha": "07/01/24",
    "hora": "09:15",
    "producto": "Cuaderno profesional Scribe",
    "categoria": "Cuadernos",
    "cantidad": 3,
    "precio_unitario": 45.5,
    "total": 136.5,
    "metodo_pago": "Efectivo",
    "vendedor": "Maria"
  },
  {
    "fecha": "07/01/24",
    "hora": "10:30",
    "producto": "LÃ¡piz Mirado 2B",
    "categoria": "Escritura",
    "cantidad": 12,
    "precio_unitario": 8.0,
    "total": 96.0,
    "metodo_pago": "Efectivo",
    "vendedor": "Maria"
  },
  {
    "fecha": "07/01/24",
    "hora": "11:45",
    "producto": "Pegamento Pritt 40g",
    "categoria": "Adhesivos",
    "cantidad": 2,
    "precio_unitario": 35.0,
    "total": 70.0,
    "metodo_pago": "Tarjeta",
    "vendedor": "Carlos"
  },
  {
    "fecha": "07/01/24",
    "hora": "14:20",
    "producto": "Hojas blancas 500pz",
    "categoria": "Papel",
    "cantidad": 1,
    "precio_unitario": 89.0,
    "total": 89.0,
    "metodo_pago": "Efectivo",
    "vendedor": "Maria"
  },
  {
    "fecha": "07/01/24",
    "hora": "16:00",
    "producto": "Pluma BIC azul",
    "categoria": "Escritura",
    "cantidad": 6,
    "precio_unitario": 7.5,
    "total": 45.0,
    "metodo_pago": "Efectivo",
    "vendedor": "Carlos"
  },
  {
    "fecha": "07/02/24",
    "hora": "09:00",
    "producto": "Carpeta tamaÃ±o carta",
    "categoria": "OrganizaciÃ³n",
    "cantidad": 4,
    "precio_unitario": 12.0,
    "total": 48.0,
    "metodo_pago": "Efectivo",
    "vendedor": "Maria"
  },
  {
    "fecha": "07/02/24",
    "hora": "10:15",
    "producto": "Marcadores Sharpie 12pz",
    "categoria": "Arte",
    "cantidad": 1,
    "precio_unitario": 185.0,
    "total": 185.0,
    "metodo_pago": "Tarjeta",
    "vendedor": "Carlos"
  },
  {
    "fecha": "07/02/24",
    "hora": "13:30",
    "producto": "Calculadora cientÃ­fica Casio",
    "categoria": "ElectrÃ³nicos",
    "cantidad": 1,
    "precio_unitario": 250.0,
    "total": 250.0,
    "metodo_pago": "Transferencia",
    "vendedor": "Maria"
  },
  {
    "fecha": "07/03/24",
    "hora": "08:45",
    "producto": "Goma Pelikan",
    "categoria": "Escritura",
    "cantidad": 10,
    "precio_unitario": 5.0,
    "total": 50.0,
    "metodo_pago": "Efectivo",
    "vendedor": "Carlos"
  },
  {
    "fecha": "07/03/24",
    "hora": "11:00",
    "producto": "Tijeras escolares",
    "categoria": "Corte",
    "cantidad": 3,
    "precio_unitario": 25.0,
    "total": 75.0,
    "metodo_pago": "Efectivo",
    "vendedor": "Maria"
  },
  {
    "fecha": "07/03/24",
    "hora": "15:30",
    "producto": "Colores Prismacolor 24pz",
    "categoria": "Arte",
    "cantidad": 1,
    "precio_unitario": 320.0,
    "total": 320.0,
    "metodo_pago": "Tarjeta",
    "vendedor": "Carlos"
  },
  {
    "fecha": "07/05/24",
    "hora": "09:30",
    "producto": "Cuaderno profesional Scribe",
    "categoria": "Cuadernos",
    "cantidad": 5,
    "precio_unitario": 45.5,
    "total": 227.5,
    "metodo_pago": "Efectivo",
    "vendedor": "Maria"
  },
  {
    "fecha": "07/05/24",
    "hora": "12:00",
    "producto": "Corrector lÃ­quido",
    "categoria": "Escritura",
    "cantidad": 4,
    "precio_unitario": 18.0,
    "total": 72.0,
    "metodo_pago": "Efectivo",
    "vendedor": "Carlos"
  },
  {
    "fecha": "07/06/24",
    "hora": "10:00",
    "producto": "Papel bond colores 100pz",
    "categoria": "Papel",
    "cantidad": 2,
    "precio_unitario": 65.0,
    "total": 130.0,
    "metodo_pago": "Tarjeta",
    "vendedor": "Maria"
  },
  {
    "fecha": "07/08/24",
    "hora": "09:15",
    "producto": "Pluma BIC negra",
    "categoria": "Escritura",
    "cantidad": 12,
    "precio_unitario": 7.5,
    "total": 90.0,
    "metodo_pago": "Efectivo",
    "vendedor": "Carlos"
  },
  {
    "fecha": "07/08/24",
    "hora": "14:45",
    "producto": "Folder manila",
    "categoria": "OrganizaciÃ³n",
    "cantidad": 20,
    "precio_unitario": 3.5,
    "total": 70.0,
    "metodo_pago": "Efectivo",
    "vendedor": "Maria"
  },
  {
    "fecha": "07/10/24",
    "hora": "11:30",
    "producto": "Marcatextos 6pz",
    "categoria": "Escritura",
    "cantidad": 2,
    "precio_unitario": 45.0,
    "total": 90.0,
    "metodo_pago": "Efectivo",
    "vendedor": "Carlos"
  },
  {
    "fecha": "07/12/24",
    "hora": "10:00",
    "producto": "Cuaderno espiral chico",
    "categoria": "Cuadernos",
    "cantidad": 8,
    "precio_unitario": 28.0,
    "total": 224.0,
    "metodo_pago": "Tarjeta",
    "vendedor": "Maria"
  },
  {
    "fecha": "07/15/24",
    "hora": "09:00",
    "producto": "LÃ¡piz Mirado 2B",
    "categoria": "Escritura",
    "cantidad": 24,
    "precio_unitario": 8.0,
    "total": 192.0,
    "metodo_pago": "Efectivo",
    "vendedor": "Carlos"
  },
  {
    "fecha": "07/15/24",
    "hora": "13:20",
    "producto": "Resistol 850 250ml",
    "categoria": "Adhesivos",
    "cantidad": 1,
    "precio_unitario": 42.0,
    "total": 42.0,
    "metodo_pago": "Efectivo",
    "vendedor": "Maria"
  },
  {
    "fecha": "07/18/24",
    "hora": "15:00",
    "producto": "Hojas blancas 500pz",
    "categoria": "Papel",
    "cantidad": 3,
    "precio_unitario": 89.0,
    "total": 267.0,
    "metodo_pago": "Tarjeta",
    "vendedor": "Carlos"
  },
  {
    "fecha": "07/20/24",
    "hora": "11:15",
    "producto": "Sacapuntas metal",
    "categoria": "Escritura",
    "cantidad": 5,
    "precio_unitario": 12.0,
    "total": 60.0,
    "metodo_pago": "Efectivo",
    "vendedor": "Maria"
  },
  {
    "fecha": "07/22/24",
    "hora": "09:45",
    "producto": "Pluma gel colores 10pz",
    "categoria": "Escritura",
    "cantidad": 2,
    "precio_unitario": 85.0,
    "total": 170.0,
    "metodo_pago": "Tarjeta",
    "vendedor": "Carlos"
  },
  {
    "fecha": "07/25/24",
    "hora": "10:30",
    "producto": "Cuaderno profesional Scribe",
    "categoria": "Cuadernos",
    "cantidad": 4,
    "precio_unitario": 45.5,
    "total": 182.0,
    "metodo_pago": "Efectivo",
    "vendedor": "Maria"
  },
  {
    "fecha": "07/28/24",
    "hora": "14:00",
    "producto": "Regla 30cm",
    "categoria": "MediciÃ³n",
    "cantidad": 6,
    "precio_unitario": 15.0,
    "total": 90.0,
    "metodo_pago": "Efectivo",
    "vendedor": "Carlos"
  },
  {
    "fecha": "07/30/24",
    "hora": "16:30",
    "producto": "Post-it 3x3",
    "categoria": "OrganizaciÃ³n",
    "cantidad": 3,
    "precio_unitario": 28.0,
    "total": 84.0,
    "metodo_pago": "Efectivo",
    "vendedor": "Maria"
  },
  {
    "fecha": "08/01/24",
    "hora": "08:30",
    "producto": "Mochila escolar bÃ¡sica",
    "categoria": "Mochilas",
    "cantidad": 1,
    "precio_unitario": 350.0,
    "total": 350.0,
    "metodo_pago": "Tarjeta",
    "vendedor": "Carlos"
  },
  {
    "fecha": "08/01/24",
    "hora": "09:00",
    "producto": "Cuaderno profesional Scribe",
    "categoria": "Cuadernos",
    "cantidad": 10,
    "precio_unitario": 45.5,
    "total": 455.0,
    "metodo_pago": "Efectivo",
    "vendedor": "Maria"
  },
  {
    "fecha": "08/01/24",
    "hora": "10:15",
    "producto": "LÃ¡piz Mirado 2B",
    "categoria": "Escritura",
    "cantidad": 36,
    "precio_unitario": 8.0,
    "total": 288.0,
    "metodo_pago": "Efectivo",
    "vendedor": "Carlos"
  },
  {
    "fecha": "08/02/24",
    "hora": "09:30",
    "producto": "Pluma BIC azul",
    "categoria": "Escritura",
    "cantidad": 24,
    "precio_unitario": 7.5,
    "total": 180.0,
    "metodo_pago": "Efectivo",
    "vendedor": "Maria"
  },
  {
    "fecha": "08/02/24",
    "hora": "11:00",
    "producto": "Colores Mapita 12pz",
    "categoria": "Arte",
    "cantidad": 5,
    "precio_unitario": 45.0,
    "total": 225.0,
    "metodo_pago": "Efectivo",
    "vendedor": "Carlos"
  },
  {
    "fecha": "08/03/24",
    "hora": "08:45",
    "producto": "Pegamento Pritt 40g",
    "categoria": "Adhesivos",
    "cantidad": 8,
    "precio_unitario": 35.0,
    "total": 280.0,
    "metodo_pago": "Tarjeta",
    "vendedor": "Maria"
  },
  {
    "fecha": "08/03/24",
    "hora": "13:00",
    "producto": "Tijeras escolares",
    "categoria": "Corte",
    "cantidad": 6,
    "precio_unitario": 25.0,
    "total": 150.0,
    "metodo_pago": "Efectivo",
    "vendedor": "Carlos"
  },
  {
    "fecha": "08/05/24",
    "hora": "09:00",
    "producto": "Cuaderno espiral chico",
    "categoria": "Cuadernos",
    "cantidad": 15,
    "precio_unitario": 28.0,
    "total": 420.0,
    "metodo_pago": "Efectivo",
    "vendedor": "Maria"
  },
  {
    "fecha": "08/05/24",
    "hora": "10:30",
    "producto": "Goma Pelikan",
    "categoria": "Escritura",
    "cantidad": 20,
    "precio_unitario": 5.0,
    "total": 100.0,
    "metodo_pago": "Efectivo",
    "vendedor": "Carlos"
  },
  {
    "fecha": "08/05/24",
    "hora": "14:20",
    "producto": "Juego de geometrÃ­a",
    "categoria": "MediciÃ³n",
    "cantidad": 4,
    "precio_unitario": 55.0,
    "total": 220.0,
    "metodo_pago": "Tarjeta",
    "vendedor": "Maria"
  },
  {
    "fecha": "08/06/24",
    "hora": "08:30",
    "producto": "Mochila escolar premium",
    "categoria": "Mochilas",
    "cantidad": 2,
    "precio_unitario": 550.0,
    "total": 1100.0,
    "metodo_pago": "Tarjeta",
    "vendedor": "Carlos"
  },
  {
    "fecha": "08/07/24",
    "hora": "09:15",
    "producto": "Diccionario espaÃ±ol",
    "categoria": "Libros",
    "cantidad": 3,
    "precio_unitario": 125.0,
    "total": 375.0,
    "metodo_pago": "Efectivo",
    "vendedor": "Maria"
  },
  {
    "fecha": "08/08/24",
    "hora": "10:00",
    "producto": "Cuaderno profesional Scribe",
    "categoria": "Cuadernos",
    "cantidad": 12,
    "precio_unitario": 45.5,
    "total": 546.0,
    "metodo_pago": "Efectivo",
    "vendedor": "Carlos"
  },
  {
    "fecha": "08/08/24",
    "hora": "11:30",
    "producto": "Pluma BIC negra",
    "categoria": "Escritura",
    "cantidad": 18,
    "precio_unitario": 7.5,
    "total": 135.0,
    "metodo_pago": "Efectivo",
    "vendedor": "Maria"
  },
  {
    "fecha": "08/08/24",
    "hora": "15:45",
    "producto": "Hojas blancas 500pz",
    "categoria": "Papel",
    "cantidad": 5,
    "precio_unitario": 89.0,
    "total": 445.0,
    "metodo_pago": "Tarjeta",
    "vendedor": "Carlos"
  },
  {
    "fecha": "08/10/24",
    "hora": "09:00",
    "producto": "LÃ¡piz Mirado 2B",
    "categoria": "Escritura",
    "cantidad": 48,
    "precio_unitario": 8.0,
    "total": 384.0,
    "metodo_pago": "Efectivo",
    "vendedor": "Maria"
  },
  {
    "fecha": "08/10/24",
    "hora": "10:20",
    "producto": "Corrector lÃ­quido",
    "categoria": "Escritura",
    "cantidad": 10,
    "precio_unitario": 18.0,
    "total": 180.0,
    "metodo_pago": "Efectivo",
    "vendedor": "Carlos"
  },
  {
    "fecha": "08/12/24",
    "hora": "08:45",
    "producto": "Cuaderno profesional Scribe",
    "categoria": "Cuadernos",
    "cantidad": 20,
    "precio_unitario": 45.5,
    "total": 910.0,
    "metodo_pago": "Tarjeta",
    "vendedor": "Maria"
  },
  {
    "fecha": "08/12/24",
    "hora": "11:00",
    "producto": "Folder manila",
    "categoria": "OrganizaciÃ³n",
    "cantidad": 50,
    "precio_unitario": 3.5,
    "total": 175.0,
    "metodo_pago": "Efectivo",
    "vendedor": "Carlos"
  },
  {
    "fecha": "08/12/24",
    "hora": "14:30",
    "producto": "Marcadores Sharpie 12pz",
    "categoria": "Arte",
    "cantidad": 3,
    "precio_unitario": 185.0,
    "total": 555.0,
    "metodo_pago": "Tarjeta",
    "vendedor": "Maria"
  },
  {
    "fecha": "08/13/24",
    "hora": "09:15",
    "producto": "Pegamento Pritt 40g",
    "categoria": "Adhesivos",
    "cantidad": 12,
    "precio_unitario": 35.0,
    "total": 420.0,
    "metodo_pago": "Efectivo",
    "vendedor": "Carlos"
  },
  {
    "fecha": "08/14/24",
    "hora": "10:00",
    "producto": "Calculadora bÃ¡sica",
    "categoria": "ElectrÃ³nicos",
    "cantidad": 4,
    "precio_unitario": 120.0,
    "total": 480.0,
    "metodo_pago": "Efectivo",
    "vendedor": "Maria"
  },
  {
    "fecha": "08/15/24",
    "hora": "08:30",
    "producto": "Cuaderno espiral chico",
    "categoria": "Cuadernos",
    "cantidad": 25,
    "precio_unitario": 28.0,
    "total": 700.0,
    "metodo_pago": "Efectivo",
    "vendedor": "Carlos"
  },
  {
    "fecha": "08/15/24",
    "hora": "09:45",
    "producto": "Pluma BIC azul",
    "categoria": "Escritura",
    "cantidad": 36,
    "precio_unitario": 7.5,
    "total": 270.0,
    "metodo_pago": "Efectivo",
    "vendedor": "Maria"
  },
  {
    "fecha": "08/15/24",
    "hora": "11:20",
    "producto": "Colores Prismacolor 24pz",
    "categoria": "Arte",
    "cantidad": 2,
    "precio_unitario": 320.0,
    "total": 640.0,
    "metodo_pago": "Tarjeta",
    "vendedor": "Carlos"
  },
  {
    "fecha": "08/15/24",
    "hora": "14:00",
    "producto": "Goma Pelikan",
    "categoria": "Escritura",
    "cantidad": 30,
    "precio_unitario": 5.0,
    "total": 150.0,
    "metodo_pago": "Efectivo",
    "vendedor": "Maria"
  },
  {
    "fecha": "08/16/24",
    "hora": "09:30",
    "producto": "Mochila escolar bÃ¡sica",
    "categoria": "Mochilas",
    "cantidad": 3,
    "precio_unitario": 350.0,
    "total": 1050.0,
    "metodo_pago": "Tarjeta",
    "vendedor": "Carlos"
  },
  {
    "fecha": "08/17/24",
    "hora": "10:15",
    "producto": "Tijeras escolares",
    "categoria": "Corte",
    "cantidad": 8,
    "precio_unitario": 25.0,
    "total": 200.0,
    "metodo_pago": "Efectivo",
    "vendedor": "Maria"
  },
  {
    "fecha": "08/18/24",
    "hora": "08:45",
    "producto": "Cuaderno profesional Scribe",
    "categoria": "Cuadernos",
    "cantidad": 15,
    "precio_unitario": 45.5,
    "total": 682.5,
    "metodo_pago": "Efectivo",
    "vendedor": "Carlos"
  },
  {
    "fecha": "08/18/24",
    "hora": "11:30",
    "producto": "Resistol 850 250ml",
    "categoria": "Adhesivos",
    "cantidad": 5,
    "precio_unitario": 42.0,
    "total": 210.0,
    "metodo_pago": "Efectivo",
    "vendedor": "Maria"
  },
  {
    "fecha": "08/20/24",
    "hora": "09:00",
    "producto": "Hojas blancas 500pz",
    "categoria": "Papel",
    "cantidad": 8,
    "precio_unitario": 89.0,
    "total": 712.0,
    "metodo_pago": "Tarjeta",
    "vendedor": "Carlos"
  },
  {
    "fecha": "08/20/24",
    "hora": "13:45",
    "producto": "Pluma gel colores 10pz",
    "categoria": "Escritura",
    "cantidad": 4,
    "precio_unitario": 85.0,
    "total": 340.0,
    "metodo_pago": "Tarjeta",
    "vendedor": "Maria"
  },
  {
    "fecha": "08/22/24",
    "hora": "10:30",
    "producto": "Cuaderno espiral chico",
    "categoria": "Cuadernos",
    "cantidad": 18,
    "precio_unitario": 28.0,
    "total": 504.0,
    "metodo_pago": "Efectivo",
    "vendedor": "Carlos"
  },
  {
    "fecha": "08/25/24",
    "hora": "09:15",
    "producto": "LÃ¡piz Mirado 2B",
    "categoria": "Escritura",
    "cantidad": 60,
    "precio_unitario": 8.0,
    "total": 480.0,
    "metodo_pago": "Efectivo",
    "vendedor": "Maria"
  },
  {
    "fecha": "08/28/24",
    "hora": "14:00",
    "producto": "Marcatextos 6pz",
    "categoria": "Escritura",
    "cantidad": 6,
    "precio_unitario": 45.0,
    "total": 270.0,
    "metodo_pago": "Efectivo",
    "vendedor": "Carlos"
  },
  {
    "fecha": "08/30/24",
    "hora": "11:00",
    "producto": "Cuaderno profesional Scribe",
    "categoria": "Cuadernos",
    "cantidad": 8,
    "precio_unitario": 45.5,
    "total": 364.0,
    "metodo_pago": "Efectivo",
    "vendedor": "Maria"
  },
  {
    "fecha": "09/02/24",
    "hora": "09:00",
    "producto": "Pluma BIC azul",
    "categoria": "Escritura",
    "cantidad": 15,
    "precio_unitario": 7.5,
    "total": 112.5,
    "metodo_pago": "Efectivo",
    "vendedor": "Carlos"
  },
  {
    "fecha": "09/02/24",
    "hora": "10:30",
    "producto": "Goma Pelikan",
    "categoria": "Escritura",
    "cantidad": 12,
    "precio_unitario": 5.0,
    "total": 60.0,
    "metodo_pago": "Efectivo",
    "vendedor": "Maria"
  },
  {
    "fecha": "09/03/24",
    "hora": "08:45",
    "producto": "Cuaderno profesional Scribe",
    "categoria": "Cuadernos",
    "cantidad": 6,
    "precio_unitario": 45.5,
    "total": 273.0,
    "metodo_pago": "Tarjeta",
    "vendedor": "Carlos"
  },
  {
    "fecha": "09/05/24",
    "hora": "11:15",
    "producto": "Hojas blancas 500pz",
    "categoria": "Papel",
    "cantidad": 2,
    "precio_unitario": 89.0,
    "total": 178.0,
    "metodo_pago": "Efectivo",
    "vendedor": "Maria"
  },
  {
    "fecha": "09/08/24",
    "hora": "09:30",
    "producto": "Corrector lÃ­quido",
    "categoria": "Escritura",
    "cantidad": 5,
    "precio_unitario": 18.0,
    "total": 90.0,
    "metodo_pago": "Efectivo",
    "vendedor": "Carlos"
  },
  {
    "fecha": "09/10/24",
    "hora": "14:00",
    "producto": "Folder manila",
    "categoria": "OrganizaciÃ³n",
    "cantidad": 15,
    "precio_unitario": 3.5,
    "total": 52.5,
    "metodo_pago": "Efectivo",
    "vendedor": "Maria"
  },
  {
    "fecha": "09/12/24",
    "hora": "10:45",
    "producto": "Pegamento Pritt 40g",
    "categoria": "Adhesivos",
    "cantidad": 3,
    "precio_unitario": 35.0,
    "total": 105.0,
    "metodo_pago": "Efectivo",
    "vendedor": "Carlos"
  },
  {
    "fecha": "09/15/24",
    "hora": "09:00",
    "producto": "Cuaderno espiral chico",
    "categoria": "Cuadernos",
    "cantidad": 7,
    "precio_unitario": 28.0,
    "total": 196.0,
    "metodo_pago": "Efectivo",
    "vendedor": "Maria"
  },
  {
    "fecha": "09/15/24",
    "hora": "11:30",
    "producto": "Pluma BIC negra",
    "categoria": "Escritura",
    "cantidad": 10,
    "precio_unitario": 7.5,
    "total": 75.0,
    "metodo_pago": "Efectivo",
    "vendedor": "Carlos"
  },
  {
    "fecha": "09/18/24",
    "hora": "13:20",
    "producto": "Tijeras escolares",
    "categoria": "Corte",
    "cantidad": 2,
    "precio_unitario": 25.0,
    "total": 50.0,
    "metodo_pago": "Efectivo",
    "vendedor": "Maria"
  },
  {
    "fecha": "09/20/24",
    "hora": "09:45",
    "producto": "LÃ¡piz Mirado 2B",
    "categoria": "Escritura",
    "cantidad": 18,
    "precio_unitario": 8.0,
    "total": 144.0,
    "metodo_pago": "Efectivo",
    "vendedor": "Carlos"
  },
  {
    "fecha": "09/22/24",
    "hora": "10:00",
    "producto": "Colores Mapita 12pz",
    "categoria": "Arte",
    "cantidad": 2,
    "precio_unitario": 45.0,
    "total": 90.0,
    "metodo_pago": "Efectivo",
    "vendedor": "Maria"
  },
  {
    "fecha": "09/25/24",
    "hora": "14:30",
    "producto": "Calculadora bÃ¡sica",
    "categoria": "ElectrÃ³nicos",
    "cantidad": 1,
    "precio_unitario": 120.0,
    "total": 120.0,
    "metodo_pago": "Tarjeta",
    "vendedor": "Carlos"
  },
  {
    "fecha": "09/28/24",
    "hora": "11:15",
    "producto": "Cuaderno profesional Scribe",
    "categoria": "Cuadernos",
    "cantidad": 4,
    "precio_unitario": 45.5,
    "total": 182.0,
    "metodo_pago": "Efectivo",
    "vendedor": "Maria"
  },
  {
    "fecha": "09/30/24",
    "hora": "09:00",
    "producto": "Marcatextos 6pz",
    "categoria": "Escritura",
    "cantidad": 3,
    "precio_unitario": 45.0,
    "total": 135.0,
    "metodo_pago": "Efectivo",
    "vendedor": "Carlos"
  }
]

const inventario = [
    {
      "producto": "Cuaderno profesional Scribe",
      "categoria": "Cuadernos",
      "precio_compra": 32.0,
      "precio_venta": 45.5,
      "stock_actual": 45,
      "stock_minimo": 20,
      "proveedor": "Papelera del Norte"
    },
    {
      "producto": "Cuaderno espiral chico",
      "categoria": "Cuadernos",
      "precio_compra": 19.0,
      "precio_venta": 28.0,
      "stock_actual": 38,
      "stock_minimo": 15,
      "proveedor": "Papelera del Norte"
    },
    {
      "producto": "Lapiz Mirado 2B",
      "categoria": "Escritura",
      "precio_compra": 5.0,
      "precio_venta": 8.0,
      "stock_actual": 120,
      "stock_minimo": 50,
      "proveedor": "Dixion Comercial"
    },
    {
      "producto": "Pluma BIC azul",
      "categoria": "Escritura",
      "precio_compra": 4.5,
      "precio_venta": 7.5,
      "stock_actual": 85,
      "stock_minimo": 40,
      "proveedor": "BIC Mexico"
    },
    {
      "producto": "Pluma BIC negra",
      "categoria": "Escritura",
      "precio_compra": 4.5,
      "precio_venta": 7.5,
      "stock_actual": 72,
      "stock_minimo": 40,
      "proveedor": "BIC Mexico"
    },
    {
      "producto": "Pluma gel colores 10pz",
      "categoria": "Escritura",
      "precio_compra": 58.0,
      "precio_venta": 85.0,
      "stock_actual": 12,
      "stock_minimo": 5,
      "proveedor": "Pelikan Mexico"
    },
    {
      "producto": "Goma Pelikan",
      "categoria": "Escritura",
      "precio_compra": 3.0,
      "precio_venta": 5.0,
      "stock_actual": 65,
      "stock_minimo": 30,
      "proveedor": "Pelikan Mexico"
    },
    {
      "producto": "Corrector liquido",
      "categoria": "Escritura",
      "precio_compra": 11.0,
      "precio_venta": 18.0,
      "stock_actual": 22,
      "stock_minimo": 10,
      "proveedor": "Pelikan Mexico"
    },
    {
      "producto": "Marcatextos 6pz",
      "categoria": "Escritura",
      "precio_compra": 28.0,
      "precio_venta": 45.0,
      "stock_actual": 18,
      "stock_minimo": 8,
      "proveedor": "Stabilo"
    },
    {
      "producto": "Sacapuntas metal",
      "categoria": "Escritura",
      "precio_compra": 7.5,
      "precio_venta": 12.0,
      "stock_actual": 25,
      "stock_minimo": 10,
      "proveedor": "Dixion Comercial"
    },
    {
      "producto": "Pegamento Pritt 40g",
      "categoria": "Adhesivos",
      "precio_compra": 22.0,
      "precio_venta": 35.0,
      "stock_actual": 28,
      "stock_minimo": 15,
      "proveedor": "Henkel Mexico"
    },
    {
      "producto": "Resistol 850 250ml",
      "categoria": "Adhesivos",
      "precio_compra": 26.0,
      "precio_venta": 42.0,
      "stock_actual": 15,
      "stock_minimo": 8,
      "proveedor": "Henkel Mexico"
    },
    {
      "producto": "Hojas blancas 500pz",
      "categoria": "Papel",
      "precio_compra": 56.0,
      "precio_venta": 89.0,
      "stock_actual": 42,
      "stock_minimo": 20,
      "proveedor": "Copamex"
    },
    {
      "producto": "Papel bond colores 100pz",
      "categoria": "Papel",
      "precio_compra": 42.0,
      "precio_venta": 65.0,
      "stock_actual": 18,
      "stock_minimo": 10,
      "proveedor": "Copamex"
    },
    {
      "producto": "Tijeras escolares",
      "categoria": "Corte",
      "precio_compra": 15.0,
      "precio_venta": 25.0,
      "stock_actual": 32,
      "stock_minimo": 15,
      "proveedor": "Barrilito"
    },
    {
      "producto": "Colores Mapita 12pz",
      "categoria": "Arte",
      "precio_compra": 28.0,
      "precio_venta": 45.0,
      "stock_actual": 25,
      "stock_minimo": 10,
      "proveedor": "Dixon Comercial"
    },
    {
      "producto": "Colores Prismacolor 24pz",
      "categoria": "Arte",
      "precio_compra": 210.0,
      "precio_venta": 320.0,
      "stock_actual": 8,
      "stock_minimo": 3,
      "proveedor": "Prismacolor Mexico"
    },
    {
      "producto": "Marcadores Sharpie 12pz",
      "categoria": "Arte",
      "precio_compra": 125.0,
      "precio_venta": 185.0,
      "stock_actual": 10,
      "stock_minimo": 4,
      "proveedor": "Newell Brands"
    },
    {
      "producto": "Folder manila",
      "categoria": "Organizacion",
      "precio_compra": 2.0,
      "precio_venta": 3.5,
      "stock_actual": 180,
      "stock_minimo": 100,
      "proveedor": "Papelera del Norte"
    },
    {
      "producto": "Carpeta tamaño carta",
      "categoria": "Organizacion",
      "precio_compra": 7.5,
      "precio_venta": 12.0,
      "stock_actual": 35,
      "stock_minimo": 20,
      "proveedor": "Wilson"
    },
    {
      "producto": "Post-it 3x3",
      "categoria": "Organizacion",
      "precio_compra": 18.0,
      "precio_venta": 28.0,
      "stock_actual": 22,
      "stock_minimo": 10,
      "proveedor": "3M Mexico"
    },
    {
      "producto": "Regla 30cm",
      "categoria": "Medicion",
      "precio_compra": 9.0,
      "precio_venta": 15.0,
      "stock_actual": 28,
      "stock_minimo": 15,
      "proveedor": "Barrilito"
    },
    {
      "producto": "Juego de geometri­a",
      "categoria": "Medicion",
      "precio_compra": 35.0,
      "precio_venta": 55.0,
      "stock_actual": 18,
      "stock_minimo": 8,
      "proveedor": "Maped"
    },
    {
      "producto": "Calculadora basica",
      "categoria": "Electronicos",
      "precio_compra": 75.0,
      "precio_venta": 120.0,
      "stock_actual": 12,
      "stock_minimo": 5,
      "proveedor": "Casio Mexico"
    },
    {
      "producto": "Calculadora cientifica Casio",
      "categoria": "Electronicos",
      "precio_compra": 165.0,
      "precio_venta": 250.0,
      "stock_actual": 6,
      "stock_minimo": 2,
      "proveedor": "Casio Mexico"
    },
    {
      "producto": "Mochila escolar basica",
      "categoria": "Mochilas",
      "precio_compra": 220.0,
      "precio_venta": 350.0,
      "stock_actual": 15,
      "stock_minimo": 5,
      "proveedor": "Textiles Escolares"
    },
    {
      "producto": "Mochila escolar premium",
      "categoria": "Mochilas",
      "precio_compra": 380.0,
      "precio_venta": 550.0,
      "stock_actual": 8,
      "stock_minimo": 3,
      "proveedor": "Textiles Escolares"
    },
    {
      "producto": "Diccionario español",
      "categoria": "Libros",
      "precio_compra": 85.0,
      "precio_venta": 125.0,
      "stock_actual": 10,
      "stock_minimo": 4,
      "proveedor": "Editorial Larousse"
    }];

// Filtros
document.getElementById('monthFilter').addEventListener('change', renderDashboard);
document.getElementById('employeeFilter').addEventListener('change', renderDashboard);

// Render
function renderDashboard() {
  const month = document.getElementById('monthFilter').value;
  const employee = document.getElementById('employeeFilter').value;

  const filteredSales = ventas.filter(s => {
    const saleMonth = parseInt(s.fecha.split('/')[0]);
    return (month === 'all' || saleMonth == month) && (employee === 'all' || s.vendedor === employee);
  });

  renderSalesTrend(filteredSales);
  renderCategoryPerformance(filteredSales);
  renderProfitMargins();
  renderEmployeePerformance(filteredSales);
  renderInventory();
}

// Chart funciones
let salesChart, categoryChart, marginChart, employeeChart;

function renderSalesTrend(data) {
  const ctx = document.getElementById('salesTrend').getContext('2d');
  if (salesChart) salesChart.destroy();
  const salesByDate = {};
  data.forEach(s => {
    salesByDate[s.fecha] = (salesByDate[s.fecha] || 0) + s.total;
  });
  salesChart = new Chart(ctx, {
    type: 'line',
    data: {
      labels: Object.keys(salesByDate),
      datasets: [{
        label: 'Ventas ($)',
        data: Object.values(salesByDate),
        borderColor: 'blue',
        fill: false
      }]
    }
  });
}

function renderCategoryPerformance(data) {
  const ctx = document.getElementById('categoryPerformance').getContext('2d');
  if (categoryChart) categoryChart.destroy();
  const categoryTotals = {};
  data.forEach(s => {
    categoryTotals[s.categoria] = (categoryTotals[s.categoria] || 0) + s.total;
  });
  categoryChart = new Chart(ctx, {
    type: 'doughnut',
    data: {
      labels: Object.keys(categoryTotals),
      datasets: [{
        data: Object.values(categoryTotals),
        backgroundColor: ['#3b82f6','#f59e0b','#10b981','#ef4444']
      }]
    }
  });
}

function renderProfitMargins() {
  const ctx = document.getElementById('profitMargins').getContext('2d');
  if (marginChart) marginChart.destroy();
  const labels = inventario.map(i => i.producto);
  const margins = inventario.map(i => i.precio_venta - i.precio_compra);
  marginChart = new Chart(ctx, {
    type: 'bar',
    data: {
      labels,
      datasets: [{ label: 'Margen ($)', data: margins, backgroundColor: '#10b981' }]
    }
  });
}

function renderEmployeePerformance(data) {
  const ctx = document.getElementById('employeePerformance').getContext('2d');
  if (employeeChart) employeeChart.destroy();
  const employees = [...new Set(data.map(s => s.vendedor))];
  const methods = [...new Set(data.map(s => s.metodo_pago))];
  const datasets = methods.map((m,i) => ({
    label: m,
    data: employees.map(e => data.filter(s => s.vendedor===e && s.metodo_pago===m).reduce((sum,s) => sum+s.total,0)),
    backgroundColor: ['#3b82f6','#f59e0b','#ef4444','#10b981'][i % 4]
  }));
  employeeChart = new Chart(ctx, {
    type: 'bar',
    data: { labels: employees, datasets },
    options: { responsive: true, plugins: { legend: { position: 'bottom' } }, scales: { x: { stacked:true }, y: { stacked:true } } }
  });
}

function renderInventory() {
  const tbody = document.getElementById('inventoryTable');
  tbody.innerHTML = '';
  inventario.forEach(i => {
    const tr = document.createElement('tr');
    if (i.stock_actual < i.stock_minimo) tr.classList.add('critical-stock');
    else if (i.stock_actual < 10) tr.classList.add('low-stock');
    tr.innerHTML = `<td class="border p-2">${i.producto}</td>
                    <td class="border p-2">${i.categoria}</td>
                    <td class="border p-2">${i.stock_actual}</td>
                    <td class="border p-2">${i.stock_minimo}</td>
                    <td class="border p-2">${i.proveedor}</td>`;
    tbody.appendChild(tr);
  });
}

renderDashboard();
