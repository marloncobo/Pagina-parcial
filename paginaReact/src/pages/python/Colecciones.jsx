import Navbar from "../../components/Navbar";
import Footer from "../../components/Footer";
import TopicLayout from "../../components/TopicLayout";

export default function Colecciones() {
  return (
    <>
      <Navbar />

      <TopicLayout
        title="Colecciones en Python: Listas, Tuplas y Diccionarios"
        intro={`Las colecciones permiten almacenar varios valores dentro de una sola variable.
En Python las colecciones más usadas son: listas, tuplas y diccionarios.
Cada una tiene una finalidad distinta dependiendo de si se desea modificar los datos o mantenerlos fijos.`}
        imgSrc="https://jarroba.com/wp-content/uploads/2018/05/Ciclo-de-vida-de-cada-método-de-Collection-de-Python-www.Jarroba.com_.png"
        videoSrc="https://www.youtube.com/embed/B9nFMZIYQl0"
        sections={[
          {
            h: "Listas",
            p: `Una lista es una colección ordenada y modificable. Se representa con corchetes.
Se pueden agregar, eliminar y cambiar elementos.`,
            code: `frutas = ["Manzana", "Banano", "Uva"]

# Acceder
print(frutas[0])       # Manzana

# Cambiar
frutas[1] = "Pera"

# Agregar
frutas.append("Mango")

# Eliminar
frutas.remove("Uva")

print(frutas)          # ['Manzana', 'Pera', 'Mango']`,
            lang: "python"
          },
          {
            h: "Recorrer listas y usar range",
            p: `Se puede recorrer directamente o usando índices.`,
            code: `nombres = ["Ana", "Luis", "Sofía"]

# Forma 1
for nombre in nombres:
    print(nombre)

# Forma 2 con índice
for i in range(len(nombres)):
    print(i, nombres[i])`,
            lang: "python"
          },
          {
            h: "Tuplas",
            p: `Una tupla es similar a una lista, pero sus valores no se pueden modificar.
Se usan cuando los datos deben mantenerse fijos.`,
            code: `punto = (4, 7)

print(punto[0])     # 4

# Las tuplas no permiten cambiar valores:
# punto[0] = 10  --> Esto genera error`,
            lang: "python"
          },
          {
            h: "Diccionarios",
            p: `Un diccionario almacena pares clave:valor. 
Se accede a los valores usando la clave, no posiciones.`,
            code: `persona = {
    "nombre": "Lucía",
    "edad": 20,
    "ciudad": "Bogotá"
}

# Acceder
print(persona["nombre"])     # Lucía

# Agregar o modificar
persona["edad"] = 21

# Eliminar un par clave-valor
del persona["ciudad"]

print(persona)`,
            lang: "python"
          },
          {
            h: "Recorrer diccionarios",
            p: `Se puede recorrer claves, valores o ambos.`,
            code: `producto = {"pan": 1500, "leche": 3000, "arroz": 2500}

for clave in producto:
    print("Clave:", clave)

for valor in producto.values():
    print("Valor:", valor)

for clave, valor in producto.items():
    print(clave, "cuesta", valor)`,
            lang: "python"
          },
          {
            h: "Conversión entre colecciones",
            p: `Python permite convertir entre tipos según la necesidad.`,
            code: `lista = [1, 2, 3]
tupla = tuple(lista)
diccionario = dict([(1, "uno"), (2, "dos")])

print(lista, tupla, diccionario)`,
            lang: "python"
          },
          {
            h: "Ejemplos prácticos",
            p: `Suma de números en una lista, búsqueda y conteo.`,
            code: `numeros = [2, 5, 8, 3, 5]

# Suma
total = sum(numeros)

# Contar cuántas veces aparece 5
veces = numeros.count(5)

# Verificar si existe un elemento
existe = 8 in numeros

print("Total:", total)
print("Aparece 5:", veces)
print("Existe 8:", existe)`,
            lang: "python"
          },
          {
            h: "Errores comunes",
            p: `1. Intentar modificar tuplas (no se puede).
2. Usar una clave inexistente en un diccionario sin comprobar.
3. Confundir posiciones con claves en diccionarios.
4. Mutar listas mientras se recorren sin cuidado.`,
          },
          {
            h: "Ejercicios para practicar",
            p: `1. Guarda 5 nombres en una lista y muestra solo los que empiecen por A.
2. Crea una tupla con 3 ciudades y muestra sus valores.
3. Crea un diccionario con productos y precios, aumenta todos los precios en 10%.
4. Cuenta cuántas palabras tiene una frase usando un diccionario.`,
            code: `# Ejemplo ejercicio 4
frase = "hola hola como estas hola"
contador = {}

for palabra in frase.split():
    if palabra in contador:
        contador[palabra] += 1
    else:
        contador[palabra] = 1

print(contador)`,
            lang: "python"
          }
        ]}
        resources={[
          { label: "Documentación oficial estructuras de datos", href: "https://docs.python.org/es/3/tutorial/datastructures.html" }
        ]}
      />

      <Footer />
    </>
  );
}
