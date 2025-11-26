import Navbar from "../../components/Navbar";
import Footer from "../../components/Footer";
import TopicLayout from "../../components/TopicLayout";

export default function Visibilidad() {
  return (
    <>
      <Navbar />

      <TopicLayout
        title="Modificadores de Visibilidad en Java"
        intro="Los modificadores de visibilidad (o de acceso) en Java controlan desde qué lugares del programa se puede acceder a los atributos, métodos o clases. Son una herramienta esencial para aplicar el principio de **encapsulamiento** dentro de la Programación Orientada a Objetos."
        imgSrc="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRVccBlVmsgxUlbp0YAZvKqVjuVaiVhgnLvSw&s"
        videoSrc="https://www.youtube.com/embed/qOiehD1bE-s?si=htg5em7r0EVRYcA5"
        sections={[
          {
            h: "¿Qué es la visibilidad?",
            p: `La visibilidad en Java se refiere al alcance o nivel de acceso que tienen las variables, métodos o clases dentro del código. 
Permite proteger los datos internos y controlar qué partes del programa pueden interactuar con ellos.`
          },
          {
            h: "Modificadores de acceso disponibles",
            p: `Java cuenta con **cuatro niveles de visibilidad**, ordenados de más abierto a más restringido:`,
            code: `public      → Accesible desde cualquier parte del programa.
protected   → Accesible dentro del mismo paquete y por clases hijas (herencia).
(default)   → Accesible solo dentro del mismo paquete (sin palabra clave).
private     → Accesible solo dentro de la misma clase.`,
            lang: "text"
          },
          {
            h: "Ejemplo básico de uso",
            p: `Veamos un ejemplo de cómo funcionan los modificadores de acceso en una clase Java:`,
            code: `public class Persona {
  public String nombre;      // Visible desde cualquier parte
  protected int edad;        // Visible desde subclases o mismo paquete
  String ciudad;             // Visibilidad por defecto (paquete)
  private String dni;        // Solo visible dentro de esta clase

  public void mostrarInfo() {
    System.out.println("Nombre: " + nombre);
    System.out.println("Edad: " + edad);
    System.out.println("Ciudad: " + ciudad);
    System.out.println("DNI: " + dni);
  }
}`,
            lang: "java"
          },
          {
            h: "Acceso desde otra clase en el mismo paquete",
            p: `Si otra clase intenta acceder a los atributos de Persona dentro del mismo paquete:`,
            code: `public class Prueba {
  public static void main(String[] args) {
    Persona p = new Persona();
    p.nombre = "Ana";     // permitido
    p.edad = 25;           // permitido (mismo paquete)
    p.ciudad = "Bogotá";   // permitido (default)
    // p.dni = "1234";     // Error: dni es private
  }
}`,
            lang: "java"
          },
          {
            h: "Acceso desde una subclase (herencia)",
            p: `El modificador protected permite que las clases hijas (aunque estén en otro paquete) accedan al atributo o método heredado.`,
            code: `public class Empleado extends Persona {
  public void mostrarEdad() {
    System.out.println("Edad (desde subclase): " + edad); // permitido
  }
}`,
            lang: "java"
          },
          {
            h: "Acceso entre paquetes diferentes",
            p: `• public → accesible desde cualquier paquete.  
• **protected** → accesible desde subclases en otros paquetes.  
• **(default)** → no accesible desde otros paquetes.  
• **private** → no accesible desde fuera de la clase.`,
            code: `// En otro paquete:
import paquete1.Persona;

public class Otro {
  public static void main(String[] args) {
    Persona p = new Persona();
    p.nombre = "Carlos";   // permitido (public)
    // p.edad = 30;         // no accesible (protected)
    // p.ciudad = "Cali";   // no accesible (default)
    // p.dni = "9999";      // no accesible (private)
  }
}`,
            lang: "java"
          },
          {
            h: "Visibilidad en métodos",
            p: `Los mismos modificadores se aplican a los métodos.  
Esto es útil para restringir el acceso a funcionalidades internas.`,
            code: `class Banco {
  private void validarPin() {
    System.out.println("Pin validado.");
  }

  public void retirarDinero() {
    validarPin(); // permitido dentro de la clase
    System.out.println("Dinero retirado con éxito.");
  }
}`,
            lang: "java"
          },
          {
            h: "Resumen de niveles de acceso",
            p: `A continuación se explica cómo se comporta cada modificador:
            
 public→ Accesible desde cualquier parte del programa, incluso en otros paquetes.  
 protected → Accesible en el mismo paquete y también desde subclases en otros paquetes.  
 (default)→ Sin palabra clave, accesible solo dentro del mismo paquete.  
 private→ Solo accesible dentro de la misma clase.`
          },
          {
            h: "Buenas prácticas",
            p: `Usa private para proteger los datos internos.  
Usa public solo en los métodos que deban ser accesibles externamente.  
Usa protected** cuando una clase base deba compartir información con sus hijas.  
Evita dejar atributos como public, a menos que sea estrictamente necesario.`
          },
          {
            h: "Preguntas comunes",
            p: `1 ¿Cuál es el nivel de acceso por defecto si no se indica nada?  
→ “default”, accesible solo dentro del mismo paquete.  

2 ¿Qué diferencia hay entre private y protected?  
→ private limita a la clase; protected permite acceso a subclases.  

3 ¿Puede una clase ser private?  
→ Solo las clases internas pueden ser private. Las clases externas pueden ser public o default.`
          }
        ]}
        resources={[
          { label: "Documentación oficial de Oracle: Modificadores de acceso", href: "https://docs.oracle.com/javase/tutorial/java/javaOO/accesscontrol.html" },
          { label: "Artículo en GeeksForGeeks: Access Modifiers in Java", href: "https://www.geeksforgeeks.org/access-modifiers-java/" }
        ]}
      />

      <Footer />
    </>
  );
}