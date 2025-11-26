import Navbar from "../../components/Navbar";
import Footer from "../../components/Footer";
import TopicLayout from "../../components/TopicLayout";

export default function MetodoAtributo() {
  return (
    <>
      <Navbar />

      <TopicLayout
        title="Métodos y Atributos en Java"
        intro="Los métodos y atributos son elementos fundamentales de la Programación Orientada a Objetos en Java. Los atributos representan el estado (datos) de un objeto, mientras que los métodos definen su comportamiento (acciones que puede realizar)."
        imgSrc="https://lh5.googleusercontent.com/W8dmHZ6xD5pbNm8sww9iTEDsa8dLdv6LwathpGMSPt7CtetRTX82Eesib2BDgY3M-m1Hbmk7RDrI7fBmZIPsT3IITl-1yQrR1pkJdHZNhiXG9lS-QpA"
        videoSrc="https://www.youtube.com/embed/og5xzGiEYEE?si=CWrlQQuJZcLRGcVl"
        sections={[
          {
            h: "¿Qué es un atributo?",
            p: `Un atributo (también llamado campo o variable de instancia) es una propiedad que almacena información sobre un objeto. 
Cada objeto puede tener valores diferentes en sus atributos, aunque pertenezcan a la misma clase.`,
            code: `public class Persona {
  // Atributos o variables de instancia
  String nombre;
  int edad;

  // Constructor
  Persona(String n, int e) {
    nombre = n;
    edad = e;
  }
}`,
            lang: "java"
          },
          {
            h: "Tipos de atributos",
            p: `Java permite varios tipos de atributos según su relación con la clase o el objeto:`,
            code: `class Ejemplo {
  // Atributo de instancia (propio de cada objeto)
  int valor;

  // Atributo estático (compartido por todos los objetos)
  static String descripcion = "Atributo estático";

  // Atributo constante (valor inmutable)
  final double PI = 3.1416;
}`,
            lang: "java"
          },
          {
            h: "¿Qué es un método?",
            p: `Un método es un bloque de código que define una acción o comportamiento de un objeto. 
Los métodos pueden recibir datos de entrada (parámetros) y devolver un resultado (valor de retorno).`,
            code: `public class Calculadora {

  // Método que suma dos números
  int sumar(int a, int b) {
    return a + b;
  }

  // Método que no devuelve valor
  void mostrarMensaje() {
    System.out.println("Bienvenido a la calculadora");
  }

  public static void main(String[] args) {
    Calculadora c = new Calculadora();
    c.mostrarMensaje();
    System.out.println("Suma: " + c.sumar(5, 7));
  }
}`,
            lang: "java"
          },
          {
            h: "Estructura de un método en Java",
            p: `La sintaxis básica de un método en Java incluye el tipo de retorno, el nombre, los parámetros y el bloque de código:`,
            code: `modificador tipoRetorno nombreMetodo(parámetros) {
    // cuerpo del método
    return valor;
}`,
            lang: "java"
          },
          {
            h: "Modificadores comunes de métodos",
            p: `• public → accesible desde cualquier parte del programa.  
• private → solo accesible dentro de la misma clase.  
• protected → accesible dentro del mismo paquete o subclases.  
• static → pertenece a la clase, no al objeto.`,
            code: `class EjemploMetodos {
  public void metodoPublico() {}
  private void metodoPrivado() {}
  protected void metodoProtegido() {}
  static void metodoEstatico() {}
}`,
            lang: "java"
          },
          {
            h: "Métodos con parámetros y retorno",
            p: `Los métodos pueden recibir uno o más parámetros y devolver valores de cualquier tipo de dato. Si no devuelven nada, su tipo es void.`,
            code: `public class Operaciones {

  int multiplicar(int x, int y) {
    return x * y;
  }

  double dividir(double a, double b) {
    return a / b;
  }

  public static void main(String[] args) {
    Operaciones op = new Operaciones();
    System.out.println("Multiplicación: " + op.multiplicar(4, 3));
    System.out.println("División: " + op.dividir(10, 2));
  }
}`,
            lang: "java"
          },
          {
            h: "Métodos estáticos vs de instancia",
            p: `Un método estático pertenece a la clase y se puede llamar sin crear un objeto.  
Un método de instancia pertenece a un objeto específico.`,
            code: `public class Ejemplo {

  static void metodoEstatico() {
    System.out.println("Soy un método estático");
  }

  void metodoDeInstancia() {
    System.out.println("Soy un método de instancia");
  }

  public static void main(String[] args) {
    Ejemplo.metodoEstatico(); // llamado sin crear objeto
    Ejemplo e = new Ejemplo();
    e.metodoDeInstancia();    // llamado con un objeto
  }
}`,
            lang: "java"
          },
          {
            h: "Buenas prácticas con métodos y atributos",
            p: `• Usa nombres descriptivos para métodos y atributos.  
• Mantén los atributos privados y usa getters/setters.  
• Evita métodos demasiado largos: divide en funciones más pequeñas.  
• Usa static solo cuando el método no dependa de instancias.`
          },
          {
            h: "Preguntas típicas de examen",
            p: `1. ¿Qué diferencia hay entre un atributo y una variable local?
→ El atributo pertenece a la clase, la variable local solo existe dentro de un método.

2. ¿Puede un método devolver más de un valor?
→ No directamente; pero puede devolver un objeto que contenga varios valores.

3. ¿Qué pasa si un método no devuelve nada?
→ Se declara con tipo void.

4. ¿Qué palabra clave permite usar un método sin crear objeto?
→ static.`
          }
        ]}
        resources={[
          { label: "Documentación oficial de Oracle sobre métodos", href: "https://docs.oracle.com/javase/tutorial/java/javaOO/methods.html" },
          { label: "Documentación sobre variables y campos", href: "https://docs.oracle.com/javase/tutorial/java/javaOO/variables.html" },
        ]}
      />

      <Footer />
    </>
  );
}
