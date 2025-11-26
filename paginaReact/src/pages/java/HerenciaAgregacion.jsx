import Navbar from "../../components/Navbar";
import Footer from "../../components/Footer";
import TopicLayout from "../../components/TopicLayout";

export default function HerenciaAgregacion() {
  return (
    <>
      <Navbar />

      <TopicLayout
        title="Herencia y Agregación en Java"
        intro={`En programación orientada a objetos, existen dos formas principales de relacionar clases:
• Herencia (IS-A): cuando una clase representa una versión más específica de otra.
• Agregación y Composición (HAS-A): cuando un objeto utiliza o contiene a otros objetos para funcionar.
Distinguir cuándo usar cada relación es clave para diseñar sistemas flexibles y bien estructurados.`}
        imgSrc="https://i0.wp.com/somoshackersdelaprogramacion.es/wp-content/uploads/2022/07/Herencia-Java.webp?fit=500%2C264&ssl=1"
        videoSrc="https://www.youtube.com/embed/XKk5k9OrAUg?si=zIQkdhXGXeQkUpe-"
        sections={[
          {
            h: "Herencia (IS-A)",
            p: `La herencia se utiliza cuando una clase es una especialización de otra. La subclase hereda atributos y métodos de la superclase, pudiendo añadir o modificar comportamiento. Esta relación se describe como “es un/una”.`,
            code: `class Animal {
  protected String nombre;
  public void comer() { System.out.println("Animal comiendo"); }
}

class Perro extends Animal {   // Perro ES UN Animal
  public void ladrar() { System.out.println("Guau"); }

  @Override
  public void comer() {        // comportamiento especializado
    System.out.println("Perro comiendo croquetas");
  }
}

Animal a = new Perro();   // Polimorfismo
a.comer();                // "Perro comiendo croquetas"`,
            lang: "java"
          },
          {
            h: "Uso de super y @Override",
            p: `Cuando una subclase tiene constructor, la primera instrucción suele ser super(...) para invocar al constructor de la superclase. 
La anotación @Override indica claramente que un método está sobrescribiendo otro, ayudando al compilador a detectar errores de firma.`,
            code: `class Persona {
  String nombre;
  Persona(String nombre) { this.nombre = nombre; }
}

class Estudiante extends Persona {
  int semestre;
  Estudiante(String nombre, int semestre) {
    super(nombre); // llamada al constructor de Persona
    this.semestre = semestre;
  }

  @Override
  public String toString() {
    return nombre + " - Semestre " + semestre;
  }
}`,
            lang: "java"
          },
          {
            h: "Polimorfismo",
            p: `Permite trabajar con un objeto utilizando el tipo de su superclase, pero ejecutando el comportamiento definido en la subclase. 
Esto ocurre en tiempo de ejecución y se conoce como “despacho dinámico”.`,
            code: `Animal x = new Perro();
x.comer();               // Llama a Perro.comer()

// Para acceder a métodos propios de la subclase:
if (x instanceof Perro) {
  Perro p = (Perro) x;   // downcasting seguro
  p.ladrar();
}`,
            lang: "java"
          },
          {
            h: "Agregación (HAS-A relación débil)",
            p: `Se utiliza cuando una clase necesita objetos de otra clase para funcionar, pero esos objetos pueden existir de forma independiente. 
La relación suele describirse como “tiene un/una”, pero los ciclos de vida son independientes.`,
            code: `class Estudiante { String nombre; }

class Curso {
  private java.util.List<Estudiante> inscritos = new java.util.ArrayList<>();
  public void inscribir(Estudiante e) { inscritos.add(e); } // Estudiante existe independientemente
}`,
            lang: "java"
          },
          {
            h: "Composición (HAS-A relación fuerte)",
            p: `La composición implica que los objetos contenidos dependen completamente de la existencia del objeto principal. 
Si el todo deja de existir, las partes también.`,
            code: `class LineaPedido {
  String producto;
  int cantidad;
  LineaPedido(String p, int c) { producto = p; cantidad = c; }
}

class Pedido {
  private java.util.List<LineaPedido> lineas = new java.util.ArrayList<>();
  public void agregarLinea(String prod, int cant) {
    lineas.add(new LineaPedido(prod, cant)); // La línea no existe fuera del pedido
  }
}`,
            lang: "java"
          },
          {
            h: "¿Cuándo usar herencia y cuándo composición?",
            p: `• Usa herencia si la relación es realmente del tipo “es un/una”.
• Usa agregación o composición si la relación es “tiene un/una”.
• Si solo necesitas reutilizar código, prefiere composición: heredar sin un verdadero IS-A genera diseños rígidos y difíciles de mantener.`
          },
          {
            h: "Ejemplo aplicado con polimorfismo y agregación",
            p: `Una nómina contiene empleados, cada uno con su propia forma de calcular su pago.`,
            code: `abstract class Empleado {
  protected String nombre;
  Empleado(String n) { nombre = n; }
  public abstract double calcularPago();
}

class EmpleadoFijo extends Empleado {
  double salario;
  EmpleadoFijo(String n, double s) { super(n); salario = s; }
  @Override public double calcularPago() { return salario; }
}

class EmpleadoPorHoras extends Empleado {
  int horas; double tarifa;
  EmpleadoPorHoras(String n, int h, double t) { super(n); horas=h; tarifa=t; }
  @Override public double calcularPago() { return horas * tarifa; }
}

class Nomina {
  private java.util.List<Empleado> empleados = new java.util.ArrayList<>();
  public void agregar(Empleado e) { empleados.add(e); }
  public double total() {
    double t = 0;
    for (Empleado e: empleados) t += e.calcularPago(); // polimorfismo
    return t;
  }
}`,
            lang: "java"
          },
          {
            h: "Preguntas típicas de examen (con respuestas)",
            p: `• ¿Qué diferencia hay entre herencia y composición?
Herencia representa una relación “es un/una”; composición/agregación representa “tiene un/una”.

• ¿Qué es polimorfismo?
Capacidad de que una referencia de tipo padre invoque métodos sobreescritos definidos en la subclase.

• ¿Cuándo preferir composición sobre herencia?
Cuando no exista una relación real de subtipo o se busque flexibilidad y menor acoplamiento.

• ¿Cómo reconocer agregación y composición?
En agregación, las partes pueden existir independientemente del todo. En composición, dependen de él.`
          }
        ]}
        resources={[
          { label: "Documentación oficial (Herencia)", href: "https://docs.oracle.com/javase/tutorial/java/IandI/index.html" },
          { label: "Sobrescritura de métodos", href: "https://docs.oracle.com/javase/tutorial/java/IandI/override.html" }
        ]}
      />

      <Footer />
    </>
  );
}
