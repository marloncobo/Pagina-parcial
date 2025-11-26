import Navbar from "../../components/Navbar";
import Footer from "../../components/Footer";
import TopicLayout from "../../components/TopicLayout";

export default function Final() {
  return (
    <>
      <Navbar />

      <TopicLayout
        title="Palabra clave final en Java"
        intro="La palabra clave final en Java se utiliza para indicar que algo no puede cambiar: una variable no puede modificarse, un método no puede sobrescribirse o una clase no puede heredarse. Es una herramienta importante para construir código seguro, predecible y fácil de mantener."
        imgSrc="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRm9UEMNyP52IhYtN09OJ98UT2idYZJBDwWsA&s"
        videoSrc="https://www.youtube.com/embed/xBzEOpwi6TE?si=T5C3fGoFj5klB9Cc"
        sections={[
          {
            h: "final en variables (constantes)",
            p: `Cuando final se aplica a un atributo o variable, significa que su valor no puede cambiar después de ser asignado. 
Se utiliza para definir constantes o valores que deben permanecer inmutables.`,
            code: `final int EDAD_MINIMA = 18;
// EDAD_MINIMA = 20; // ❌ Error: no se puede reasignar

class Persona {
  private final String documento;

  public Persona(String documento) {
    this.documento = documento; // Se asigna una única vez
  }
}

// documento no puede cambiar después de asignarse`,
            lang: "java"
          },
          {
            h: "final en métodos (evita sobrescritura)",
            p: `Si un método es declarado como final, las clases hijas no podrán sobrescribirlo (override). 
Se usa cuando deseas asegurar comportamiento fijo o evitar cambios indeseados en subclases.`,
            code: `class Animal {
  public final void respirar() {
    System.out.println("Respirando...");
  }
}

class Perro extends Animal {
  // ❌ No se puede sobrescribir
  // public void respirar() { ... }
}`,
            lang: "java"
          },
          {
            h: "final en clases (evita herencia)",
            p: `Si una clase se declara como final, no puede tener clases hijas. 
Java usa final en clases para seguridad, diseño cerrado o prevención de extensiones.`,
            code: `final class Conexion {
  public void conectar() {
    System.out.println("Conectando...");
  }
}

// ❌ No se puede heredar
// class ConexionSegura extends Conexion { } // Error`,
            lang: "java"
          },
          {
            h: "final y objetos (importante entender)",
            p: `final evita que la VARIABLE cambie de referencia, pero si el objeto es mutable, su contenido sí puede cambiar.`,
            code: `final Persona p = new Persona("1010");
p.setNombre("Juan"); // ✅ Se puede cambiar el estado interno
// p = new Persona("2020"); // ❌ No se puede cambiar la referencia`,
            lang: "java"
          },
          {
            h: "final y inmutabilidad",
            p: `Marcar atributos como final es el primer paso para construir clases inmutables (estado que no cambia). 
Java favorece la inmutabilidad para mayor seguridad y claridad.`,
            code: `final class Punto {
  private final int x;
  private final int y;

  public Punto(int x, int y) {
    this.x = x;
    this.y = y;
  }

  public int getX() { return x; }
  public int getY() { return y; }
}`,
            lang: "java"
          },
          {
            h: "Preguntas típicas de examen (con respuestas)",
            p: `1) ¿Qué significa final en una variable?
→ Que su valor no puede cambiar después de asignarse. Es decir, se vuelve constante.

2) ¿Qué ocurre si se marca un método como final?
→ La clase hija no puede sobrescribirlo. El comportamiento queda fijo.

3) ¿Qué implica que una clase sea final?
→ Que no puede ser heredada. Se bloquea la extensión.

4) ¿final hace a un objeto completamente inmutable?
→ No. final impide cambiar la referencia, pero el estado interno puede cambiar si la clase es mutable.

5) ¿Cuándo usar final en la práctica?
→ Para constantes, para proteger comportamiento, para prevenir errores de herencia y para diseñar clases inmutables.`
          }
        ]}
        resources={[
          { label: "Documentación oficial final", href: "https://docs.oracle.com/javase/tutorial/java/nutsandbolts/final.html" },
          { label: "Effective Java (Inmutabilidad)", href: "https://jcip.net/annotations/doc/" }
        ]}
      />

      <Footer />
    </>
  );
}
