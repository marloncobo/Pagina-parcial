import Navbar from "../../components/Navbar";
import Footer from "../../components/Footer";
import TopicLayout from "../../components/TopicLayout";

export default function Interfaces() {
  return (
    <>
      <Navbar />

      <TopicLayout
        title="Interfaces en Java"
        intro="Las interfaces en Java son un pilar fundamental de la Programación Orientada a Objetos. Permiten definir un conjunto de métodos que una clase debe implementar, promoviendo la abstracción, el desacoplamiento y la reutilización del código."
        imgSrc="https://miro.medium.com/1*WQaJFptaOINDMxh38gNQAQ.png"
        videoSrc="https://www.youtube.com/embed/7MlB-K9AMxY?si=RdH6xlMrLoDobPZX"
        sections={[
          {
            h: "¿Qué es una interfaz?",
            p: `Una interfaz en Java es una colección de métodos abstractos (sin implementación) y constantes. Sirve como un contrato que las clases se comprometen a cumplir.

Al implementar una interfaz, una clase se compromete a proporcionar código para cada uno de los métodos definidos en ella.

Antes de Java 8, las interfaces solo podían tener métodos abstractos. A partir de Java 8, pueden incluir:
• Métodos default (con implementación por defecto).
• Métodos static (de utilidad).
• Constantes (final y static por defecto).`,
            code: `interface Figura {
  void dibujar(); // Método abstracto por defecto
}

class Cuadrado implements Figura {
  @Override
  public void dibujar() {
    System.out.println("Dibujando un cuadrado");
  }
}`,
            lang: "java"
          },
          {
            h: "Implementación múltiple de interfaces",
            p: `Una de las mayores ventajas de las interfaces es que una clase puede implementar múltiples interfaces. Esto permite simular herencia múltiple (que no está permitida con clases en Java).`,
            code: `interface Volador {
  void volar();
}

interface Nadador {
  void nadar();
}

class Pato implements Volador, Nadador {
  public void volar() {
    System.out.println("El pato vuela");
  }

  public void nadar() {
    System.out.println("El pato nada");
  }
}`,
            lang: "java"
          },
          {
            h: "Métodos default y static en interfaces (Java 8+)",
            p: `Desde Java 8, las interfaces pueden contener métodos default y static:

• **default**: tienen una implementación por defecto. Permiten añadir nuevos comportamientos sin romper las clases existentes.
• **static**: pertenecen a la interfaz y se llaman directamente desde ella.`,
            code: `interface Operaciones {
  default void saludar() {
    System.out.println("Hola desde la interfaz");
  }

  static int sumar(int a, int b) {
    return a + b;
  }
}

class Calculadora implements Operaciones {}

public class Main {
  public static void main(String[] args) {
    Calculadora c = new Calculadora();
    c.saludar(); // Método default
    System.out.println(Operaciones.sumar(3, 5)); // Método static
  }
}`,
            lang: "java"
          },
          {
            h: "Diferencias entre Clase Abstracta e Interfaz",
            p: `Aunque ambas se usan para lograr abstracción, tienen diferencias claras:

| Característica | Clase Abstracta | Interfaz |
|-----------------|-----------------|-----------|
| Herencia | Solo se puede heredar una | Se pueden implementar múltiples |
| Métodos | Puede tener abstractos y concretos | Solo abstractos (y default/static) |
| Constructores | Sí | No |
| Variables | Puede tener variables de instancia | Solo constantes (public static final) |
| Uso principal | Base común con comportamiento parcial | Contrato que define capacidades |

Usar interfaces es más flexible cuando se desea que distintas clases no relacionadas compartan comportamientos comunes.`,
          },
          {
            h: "Interfaces funcionales y expresiones lambda (Java 8+)",
            p: `Una **interfaz funcional** es aquella que tiene un solo método abstracto. Estas son esenciales para el uso de expresiones lambda y programación funcional en Java.

Ejemplo clásico: Runnable, Comparator, ActionListener, etc.`,
            code: `@FunctionalInterface
interface Operacion {
  int operar(int a, int b);
}

public class Main {
  public static void main(String[] args) {
    // Uso de expresión lambda con interfaz funcional
    Operacion suma = (a, b) -> a + b;
    System.out.println("Resultado: " + suma.operar(4, 6));
  }
}`,
            lang: "java"
          },
          {
            h: "Preguntas típicas de examen",
            p: `1. ¿Puede una interfaz tener atributos? → Solo constantes (public static final).
2. ¿Puede una interfaz tener métodos con implementación? → Sí, mediante métodos default y static.
3. ¿Una clase puede implementar varias interfaces? → Sí.
4. ¿Qué es una interfaz funcional? → Aquella con un solo método abstracto.
5. ¿Puede una interfaz extender otra interfaz? → Sí, y puede extender múltiples.`
          }
        ]}
        resources={[
          { label: "Documentación oficial de Oracle sobre interfaces", href: "https://docs.oracle.com/javase/tutorial/java/IandI/createinterface.html" },
          { label: "Video explicativo sobre la diferencia entre clases abstractas e interfaces en Java", href: "https://youtu.be/Bj2ta9xv4cM?si=GGFUBUSxsEUzQMlx" }
        ]}
      />

      <Footer />
    </>
  );
}