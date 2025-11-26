import Navbar from "../../components/Navbar";
import Footer from "../../components/Footer";
import TopicLayout from "../../components/TopicLayout";

export default function Abstractos() {
  return (
    <>
      <Navbar />

      <TopicLayout
        title="Métodos y Clases Abstractos en Java"
        intro="Las clases y métodos abstractos son herramientas fundamentales en Java para representar conceptos generales que comparten características comunes, pero cuyos detalles específicos pueden variar. Su uso está profundamente ligado al principio de abstracción en la Programación Orientada a Objetos."
        imgSrc="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcR7l1bWupAIuHfgENuVqNEKpLuLzQ-P9LhCnw&s"
        videoSrc="https://www.youtube.com/embed/I4o7fvSQvBA"
        sections={[
          {
            h: "¿Qué es una clase abstracta?",
            p: `Una clase abstracta es una clase que no puede ser instanciada directamente (es decir, no podemos crear objetos de ella). Su propósito es servir como un modelo o plantilla común para otras clases.
            
Una clase abstracta puede contener:
• Métodos abstractos (sin implementación).
• Métodos concretos (con código).
• Atributos.
• Constructores (aunque no se instancie).
            
Se utiliza cuando queremos definir una estructura común pero permitir que cada subclase especifique su propio comportamiento.`,
            code: `abstract class Figura {
  String color;

  // Método abstracto (sin cuerpo)
  abstract void dibujar();

  // Método concreto (con implementación)
  void mostrarColor() {
    System.out.println("Color: " + color);
  }
}

class Circulo extends Figura {
  @Override
  void dibujar() {
    System.out.println("Dibujando un círculo");
  }
}`,
            lang: "java"
          },
          {
            h: "Métodos abstractos y su importancia",
            p: `Un método abstracto es aquel que se declara sin cuerpo. Este método obliga a las clases hijas a proporcionar una implementación. 
            
Se usa cuando sabemos que todas las subclases deben tener un comportamiento en común, pero dicho comportamiento será diferente para cada una.`,
            code: `abstract class Animal {
  abstract void sonido(); // Método abstracto
}

class Perro extends Animal {
  @Override
  void sonido() {
    System.out.println("El perro ladra");
  }
}

class Gato extends Animal {
  @Override
  void sonido() {
    System.out.println("El gato maúlla");
  }
}`,
            lang: "java"
          },
          {
            h: "Constructores en clases abstractas",
            p: `Aunque una clase abstracta no puede ser instanciada, sí puede tener constructores. Estos constructores son llamados por las subclases cuando se crea un objeto concreto.`,
            code: `abstract class Vehiculo {
  String marca;

  Vehiculo(String marca) {
    this.marca = marca;
  }
}

class Carro extends Vehiculo {
  Carro(String marca) {
    super(marca);
  }
}`,
            lang: "java"
          },
          {
            h: "Diferencia entre Clase Abstracta e Interfaz",
            p: `Ambas permiten definir estructuras comunes, pero tienen diferencias clave:

CLASE ABSTRACTA:
• Puede tener atributos y métodos concretos.
• Puede tener constructores.
• Se usa cuando las clases comparten comportamiento base.

INTERFAZ:
• No tiene implementación (hasta Java 8, donde se agregan métodos default).
• No puede tener constructores.
• Se usa para definir capacidades o comportamientos que una clase puede adoptar.`,
            code: `// Clase abstracta
abstract class Figura {
  abstract void dibujar();
}

// Interfaz
interface Dibujable {
  void dibujar(); // Siempre público y abstracto por defecto
}`,
            lang: "java"
          },
          {
            h: "¿Cuándo usar abstracción?",
            p: `Utiliza clases abstractas cuando:
• Necesites una base común para varias clases hijas.
• Desees compartir atributos o métodos ya implementados.
• Quieras obligar a las subclases a implementar acciones específicas.

Ejemplo real:
La clase abstracta "Empleado" podría tener atributos comunes como nombre y salario, pero el cálculo de bonificación dependería del tipo de empleado.`
          },
          {
            h: "Preguntas típicas de examen",
            p: `1. ¿Puede una clase abstracta ser instanciada?
→ No, solo puede heredarse.
            
2. ¿Puede una clase abstracta tener métodos concretos?
→ Sí.

3. ¿Puede una clase abstracta tener constructor?
→ Sí, para inicializar atributos y ser usado por las subclases.

4. ¿Qué pasa si una clase hija no implementa los métodos abstractos?
→ Debe declararse abstracta también.

5. Diferencia clave entre abstract y interface:
→ La clase abstracta puede tener implementación y estado; la interfaz define comportamientos pero no estado.`
          }
        ]}
        resources={[
          { label: "Documentación oficial de Oracle sobre clases abstractas", href: "https://docs.oracle.com/javase/tutorial/java/IandI/abstract.html" },
          { label: "Video explicativo en YouTube", href: "https://www.youtube.com/embed/I4o7fvSQvBA" }
        ]}
      />

      <Footer />
    </>
  );
}
