// src/pages/python/EstructurasControl.jsx
import Navbar from "../../components/Navbar";
import Footer from "../../components/Footer";
import TopicLayout from "../../components/TopicLayout";

export default function EstructurasControl() {
  return (
    <>
      <Navbar />

      <TopicLayout
        title="Estructuras de Control en Python"
        intro={`Las estructuras de control permiten decidir qué instrucciones ejecutar y cuántas veces repetirlas.
En Python los bloques se delimitan por indentación, no por llaves. Por eso es importante mantener los espacios de manera consistente.`}
        imgSrc="https://cdn.worldvectorlogo.com/logos/python-5.svg"
        videoSrc="https://www.youtube.com/embed/_uQrJ0TkZlc"
        sections={[
          {
            h: "Condicionales: if, elif, else",
            p: `Se usan para tomar decisiones en el programa. Se evalúa una condición y, dependiendo del resultado, se ejecuta un bloque de código.`,
            code: `edad = 16

if edad >= 18:
    print("Eres mayor de edad")
elif edad >= 13:
    print("Eres adolescente")
else:
    print("Eres niño")`,
            lang: "python"
          },
          {
            h: "Operadores que se usan en condiciones",
            p: `Comparación: ==, !=, <, <=, >, >=
Lógicos: and, or, not
Pertenencia: in / not in`,
            code: `usuario = "ana"
usuarios_permitidos = ["ana", "carlos", "luis"]

if usuario in usuarios_permitidos and usuario != "":
    print("Acceso permitido")
else:
    print("Acceso denegado")`,
            lang: "python"
          },
          {
            h: "Condición en una sola línea (if corto)",
            p: `Se usa para asignar valores dependiendo de una condición.`,
            code: `nota = 75
resultado = "Aprobado" if nota >= 60 else "Reprobado"
print(resultado)`,
            lang: "python"
          },
          {
            h: "Ciclo while",
            p: `Repite un bloque de código mientras la condición siga siendo verdadera. 
Se usa cuando no se sabe exactamente cuántas repeticiones serán necesarias.`,
            code: `contador = 1

while contador <= 5:
    print("Intento:", contador)
    contador += 1`,
            lang: "python"
          },
          {
            h: "Ciclo for",
            p: `Repite código recorriendo elementos de una secuencia como listas, cadenas o rangos numéricos.`,
            code: `frutas = ["Manzana", "Pera", "Uva"]

for fruta in frutas:
    print(fruta)`,
            lang: "python"
          },
          {
            h: "Recorrer un rango de números",
            p: `range(inicio, fin, paso) genera secuencias numéricas.`,
            code: `for numero in range(1, 6):
    print(numero)`,
            lang: "python"
          },
          {
            h: "Salto y ruptura en ciclos: break y continue",
            p: `break detiene el ciclo por completo.
continue salta directamente a la siguiente vuelta.`,
            code: `for i in range(1, 6):
    if i == 3:
        continue
    print(i)`,
            lang: "python"
          },
          {
            h: "Patrones muy usados",
            p: `Validar hasta que se reciba una entrada correcta, contar elementos y acumular valores.`,
            code: `# Validar entrada numérica
n = None
while n is None:
    entrada = input("Ingrese un número entero: ")
    if entrada.isdigit():
        n = int(entrada)

# Acumulador
valores = [10, 20, 5]
total = 0
for v in valores:
    total += v
print("Total:", total)`,
            lang: "python"
          },
          {
            h: "Errores comunes",
            p: `1. No indentar correctamente.
2. Usar "=" en vez de "==" al comparar.
3. No actualizar la condición en un while (genera bucles infinitos).
4. Olvidar que range no incluye el valor final.`,
          },
          {
            h: "Ejercicios para practicar",
            p: `1. Mostrar la tabla del 8 del 1 al 10.
2. Contar cuántas vocales tiene una palabra.
3. Sumar los números pares entre 1 y 100.
4. Pedir números hasta ingresar la palabra "fin" y mostrar el promedio.`,
            code: `# Ejemplo ejercicio 2
texto = "Programación en Python"
contador = 0
for letra in texto.lower():
    if letra in "aeiou":
        contador += 1
print("Vocales:", contador)`,
            lang: "python"
          }
        ]}
        resources={[
          { label: "Documentación oficial de control de flujo", href: "https://docs.python.org/es/3/tutorial/controlflow.html" }
        ]}
      />

      <Footer />
    </>
  );
}
