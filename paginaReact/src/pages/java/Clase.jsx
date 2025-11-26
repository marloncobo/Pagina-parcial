import Navbar from "../../components/Navbar";
import Footer from "../../components/Footer";
import TopicLayout from "../../components/TopicLayout";

export default function Clase() {
  return (
    <>
      <Navbar />

      <TopicLayout
        title="Clases en Java"
        intro="Una clase en Java es una plantilla o un modelo a partir del cual se crean objetos. Define atributos (características) y métodos (acciones) que los objetos creados a partir de ella podrán tener."
        imgSrc="https://cdn-wcsm.alura.com.br/2025/04/importando-classes-em-java.1641549886.png"
        videoSrc="https://www.youtube.com/embed/eIrMbAQSU34"  // Video embebido de introducción a POO
        sections={[
          {
            h: "¿Qué es una clase?",
            p: `Una clase es una estructura en Java que permite representar conceptos del mundo real dentro de un programa. Por ejemplo, una Persona, un Carro, un Estudiante, etc.

Cada clase define:
• Atributos → describen características.
• Métodos → describen comportamientos o acciones.`,
            code: `class Persona {
  String nombre;
  int edad;

  void saludar() {
    System.out.println("Hola, mi nombre es " + nombre);
  }
}`,
            lang: "java"
          },
          {
            h: "¿Qué es un objeto?",
            p: `Un objeto es una instancia de una clase. Es decir, cuando se crea algo basado en la clase.
            
Si la clase es la plantilla, el objeto es el producto final. Cada objeto tiene sus propios valores en los atributos.`,
            code: `Persona p1 = new Persona();
p1.nombre = "Juan";
p1.edad = 20;
p1.saludar(); // Imprime: Hola, mi nombre es Juan`,
            lang: "java"
          },
          {
            h: "Constructores",
            p: `Un constructor es un método especial que se ejecuta cuando se crea un objeto. 
Sirve para inicializar los atributos desde el comienzo.`,
            code: `class Persona {
  String nombre;
  int edad;

  // Constructor
  Persona(String nombre, int edad) {
    this.nombre = nombre;  // this se refiere al atributo de la clase
    this.edad = edad;
  }
}

Persona p2 = new Persona("Maria", 22);`,
            lang: "java"
          },
          {
            h: "this (¿Qué significa?)",
            p: `La palabra clave this se utiliza dentro de una clase para referirse a los atributos del objeto actual.
            
Se usa principalmente cuando los nombres de parámetros y atributos coinciden.`,
            code: `this.nombre = nombre; // atributo = parámetro`,
            lang: "java"
          },
          {
            h: "Buena práctica: Separar datos y lógica",
            p: `Es recomendable que una clase tenga como objetivo representar claramente un concepto.

Ejemplo **malo**:
• Clase con demasiadas funciones mezcladas.

Ejemplo **bueno**:
• Clase Persona → atributos + métodos relacionados con una persona.`
          },
          {
            h: "Preguntas típicas de examen",
            p: `1. ¿Qué es una clase?
→ Un modelo o plantilla para crear objetos.

2. ¿Qué es un objeto?
→ Una instancia concreta de una clase.

3. ¿Qué es un constructor?
→ Un método especial que inicializa los atributos de un objeto.

4. ¿Qué hace la palabra this?
→ Se refiere al objeto actual.

5. ¿Se puede tener varios constructores en una clase?
→ Sí, mediante sobrecarga de constructores.`
          }
        ]}
        resources={[
          { label: "Documentación oficial sobre clases", href: "https://docs.oracle.com/javase/tutorial/java/javaOO/classes.html" },
          { label: "Video recomendado sobre Clases y Objetos", href: "https://www.youtube.com/embed/eIrMbAQSU34" }
        ]}
      />

      <Footer />
    </>
  );
}
