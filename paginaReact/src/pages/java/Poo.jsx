import Navbar from "../../components/Navbar";
import Footer from "../../components/Footer";
import TopicLayout from "../../components/TopicLayout";

export default function POO() {
  return (
    <>
      <Navbar />

      <TopicLayout
        title="Programación Orientada a Objetos (POO) en Java"
        intro="La Programación Orientada a Objetos (POO) es un paradigma de programación que organiza el código en torno a objetos, que combinan datos (atributos) y comportamientos (métodos). En Java, todo gira alrededor de las clases y los objetos."
        imgSrc="https://ecosistema.buap.mx/forms/files/dspace-23/Principios-POO.png"
        videoSrc="https://www.youtube.com/embed/hBh_CC5y8-s"
        sections={[
          {
            h: "Concepto de POO",
            p: `La POO se basa en representar entidades del mundo real mediante clases y objetos. 
Cada objeto tiene atributos (propiedades) y métodos (acciones). 
Este enfoque facilita la reutilización, organización y mantenimiento del código.`
          },
          {
            h: "Principales pilares de la POO",
            p: `La Programación Orientada a Objetos se sostiene sobre cuatro pilares fundamentales:`,
            code: `1. **Encapsulamiento** → proteger los datos internos del objeto.
2. **Herencia** → permitir que una clase herede atributos y métodos de otra.
3. **Polimorfismo** → permitir que un mismo método tenga diferentes comportamientos.
4. **Abstracción** → representar ideas generales sin mostrar los detalles de implementación.`
          },
          {
            h: "Clases y Objetos",
            p: `Una **clase** es un molde o plantilla que define las características y comportamientos de los objetos.
Un **objeto** es una instancia de esa clase, es decir, una versión concreta que ocupa memoria.`,
            code: `// Ejemplo simple de clase y objeto
public class Persona {
  String nombre;
  int edad;

  void saludar() {
    System.out.println("Hola, mi nombre es " + nombre);
  }

  public static void main(String[] args) {
    Persona p1 = new Persona();  // Creación del objeto
    p1.nombre = "Ana";
    p1.edad = 25;
    p1.saludar();  // Llamada a un método
  }
}`,
            lang: "java"
          },
          {
            h: "Relación entre clase y objeto",
            p: `La clase define las propiedades comunes y los comportamientos; los objetos representan casos específicos de esa clase.`,
            code: `class Coche {
  String color;
  int velocidad;

  void acelerar() {
    velocidad += 10;
  }

  void frenar() {
    velocidad -= 10;
  }
}

public class Main {
  public static void main(String[] args) {
    Coche c1 = new Coche();
    c1.color = "Rojo";
    c1.acelerar();
    System.out.println("Velocidad del coche: " + c1.velocidad + " km/h");
  }
}`,
            lang: "java"
          },
          {
            h: "Ventajas de la POO",
            p: ` Facilita la reutilización del código.  
 Permite una mejor organización de los programas grandes.  
 Fomenta la modularidad (dividir en partes pequeñas y manejables).  
 Hace más fácil el mantenimiento y la ampliación del software.`
          },
          {
            h: "Modularidad y Reutilización",
            p: `En la POO, una vez que creas una clase, puedes usarla tantas veces como necesites sin volver a escribir el código. Esto mejora la eficiencia y reduce errores.`,
            code: `public class Calculadora {
  int sumar(int a, int b) {
    return a + b;
  }
}

public class Main {
  public static void main(String[] args) {
    Calculadora calc = new Calculadora();
    System.out.println("Resultado: " + calc.sumar(5, 3));
  }
}`,
            lang: "java"
          },
          {
            h: "Relaciones entre clases",
            p: `En la POO, las clases pueden interactuar entre sí:
• Asociación: una clase usa otra.
• Agregación: una clase contiene a otra, pero de forma independiente.
• Composición: una clase contiene a otra y depende de ella.`,
            code: `class Motor {
  void encender() {
    System.out.println("Motor encendido");
  }
}

class Coche {
  Motor motor = new Motor(); // Composición

  void arrancar() {
    motor.encender();
    System.out.println("Coche arrancando");
  }
}

public class Main {
  public static void main(String[] args) {
    Coche c = new Coche();
    c.arrancar();
  }
}`,
            lang: "java"
          },
          {
            h: "Resumen rápido",
            p: `• Una **clase** define cómo será un tipo de objeto.  
• Un **objeto** es una instancia concreta de esa clase.  
• La **POO** agrupa datos y comportamientos.  
• Los **pilares** de la POO son: Encapsulamiento, Herencia, Polimorfismo y Abstracción.`
          },
          {
            h: "Preguntas comunes de POO",
            p: `1 ¿Qué diferencia hay entre una clase y un objeto?  
→ La clase es el modelo, el objeto es la instancia.  

2 ¿Qué significa encapsulamiento?  
→ Proteger los datos del acceso directo desde fuera de la clase.  

3 ¿Por qué Java es un lenguaje orientado a objetos?  
→ Porque organiza el código mediante clases, objetos y relaciones entre ellos.`
          }
        ]}
        resources={[
          { label: "Tutorial oficial de Java - Clases y Objetos", href: "https://docs.oracle.com/javase/tutorial/java/javaOO/index.html" },
          { label: "Artículo sobre pilares de la POO", href: "https://www.geeksforgeeks.org/object-oriented-programming-oops-concept-in-java/" }
        ]}
      />

      <Footer />
    </>
  );
}