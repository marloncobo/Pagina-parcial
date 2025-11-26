import Navbar from "../../components/Navbar";
import Footer from "../../components/Footer";
import TopicLayout from "../../components/TopicLayout";

export default function Constructores() {
  return (
    <>
      <Navbar />

      <TopicLayout
        title="Constructores en Java"
        intro="Un constructor es un método especial que se ejecuta al crear un objeto. Sirve para inicializar sus atributos y preparar el estado inicial. Tiene el mismo nombre de la clase, no devuelve valor (ni siquiera void) y puede estar sobrecargado."
        imgSrc="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTSut4oyqGgSFHWSDp5F8TE1MNFpB8pYSoRvw&s"
        videoSrc="https://www.youtube-nocookie.com/embed/pgBk8HC7jbU" 
        sections={[
          {
            h: "Reglas básicas de los constructores",
            p: `• El nombre del constructor debe ser exactamente el mismo que el de la clase.
• No tiene tipo de retorno (no se escribe void).
• Se invoca automáticamente con new.
• Puede estar sobrecargado (varias versiones con distintos parámetros).
• Si no defines ninguno, Java crea un constructor por defecto (sin parámetros).`
          },
          {
            h: "Constructor por defecto vs. definido por el programador",
            p: `Si no defines constructores, el compilador agrega uno por defecto sin parámetros.
Si defines al menos uno, el de por defecto ya no se genera automáticamente (deberás crearlo tú si lo quieres).`,
            code: `class Persona {
  String nombre;
  int    edad;

  // Constructor por defecto (generado por el compilador si no defines ninguno)
  // Persona() {}

  // Si defines este, el por defecto ya no se genera automáticamente
  Persona(String nombre, int edad) {
    this.nombre = nombre;
    this.edad = edad;
  }
}

// Uso
Persona p1 = new Persona("Ana", 21);
// Persona p2 = new Persona(); // ERROR si no creas un constructor vacío
`,
            lang: "java"
          },
          {
            h: "Constructores con parámetros",
            p: `Se usan para asegurar que el objeto nazca en un estado válido y completo.`,
            code: `class CuentaBancaria {
  String titular;
  double saldo;

  CuentaBancaria(String titular, double saldoInicial) {
    this.titular = titular;
    this.saldo   = saldoInicial;
  }
}

CuentaBancaria c1 = new CuentaBancaria("Luis", 500_000);`,
            lang: "java"
          },
          {
            h: "Sobrecarga de constructores",
            p: `La sobrecarga permite múltiples constructores con distinta lista de parámetros. Es útil para ofrecer formas alternativas de creación.`,
            code: `class Rectangulo {
  int ancho;
  int alto;

  // 1) Por defecto
  Rectangulo() {
    this(1, 1); // delega en el otro constructor
  }

  // 2) Con parámetros
  Rectangulo(int ancho, int alto) {
    this.ancho = ancho;
    this.alto  = alto;
  }
}

Rectangulo r1 = new Rectangulo();       // 1x1
Rectangulo r2 = new Rectangulo(4, 10);  // 4x10`,
            lang: "java"
          },
          {
            h: "this() para encadenar constructores",
            p: `Dentro de un constructor puedes llamar a otro constructor de la misma clase usando this(). Debe ser la primera línea.`,
            code: `class Usuario {
  String nombre;
  String rol;

  Usuario() {
    this("Invitado", "LECTOR"); // Debe ser la primera línea
  }

  Usuario(String nombre) {
    this(nombre, "LECTOR");
  }

  Usuario(String nombre, String rol) {
    this.nombre = nombre;
    this.rol    = rol;
  }
}`,
            lang: "java"
          },
          {
            h: "super() para inicializar la superclase",
            p: `En herencia, el primer paso de un constructor de la subclase es llamar al constructor de la superclase con super(...). Si no escribes nada, Java inserta super() implícito.`,
            code: `class Empleado {
  String nombre;
  Empleado(String nombre) { this.nombre = nombre; }
}

class EmpleadoTiempoCompleto extends Empleado {
  double salario;
  EmpleadoTiempoCompleto(String nombre, double salario) {
    super(nombre);          // llama al constructor de Empleado
    this.salario = salario; // inicializa lo propio
  }
}`,
            lang: "java"
          },
          {
            h: "Orden de inicialización en Java",
            p: `Cuando creas un objeto de una subclase, el orden es:
1) Carga de la clase (una vez) → se ejecutan bloques static en orden de aparición.
2) Inicialización de atributos de la superclase.
3) Bloques de inicialización de instancia de la superclase.
4) Constructor de la superclase.
5) Inicialización de atributos de la subclase.
6) Bloques de inicialización de instancia de la subclase.
7) Constructor de la subclase.`,
            code: `class A {
  static { System.out.println("static A"); }
  { System.out.println("instancia A"); }
  A() { System.out.println("ctor A"); }
}

class B extends A {
  static { System.out.println("static B"); }
  { System.out.println("instancia B"); }
  B() { System.out.println("ctor B"); }
}

// new B() imprime:
// static A
// static B
// instancia A
// ctor A
// instancia B
// ctor B`,
            lang: "java"
          },
          {
            h: "Bloques de inicialización (estáticos y de instancia)",
            p: `• Bloque estático: se ejecuta una única vez al cargar la clase (útil para inicializar recursos compartidos).
• Bloque de instancia: se ejecuta cada vez que se crea un objeto, antes del constructor.`,
            code: `class Config {
  static String URL;

  static {
    URL = "https://api.midominio.com";
    System.out.println("Cargando configuración estática");
  }

  { // bloque de instancia
    System.out.println("Preparando instancia...");
  }

  Config() {
    System.out.println("Constructor de Config");
  }
}`,
            lang: "java"
          },
          {
            h: "Buenas prácticas con constructores",
            p: `• Valida parámetros (por ejemplo, no permitir nulos si no tiene sentido).
• Evita lógica pesada (abre archivos o conexiones fuera del constructor).
• Usa this(...) para centralizar la inicialización y no duplicar código.
• Si heredas, inicializa lo de la superclase con super(...).`
          },
          {
            h: "Errores comunes",
            p: `• Escribir un tipo de retorno (¡no llevan!).
• No crear constructor vacío cuando tu código lo necesita.
• Olvidar usar this para distinguir entre atributo y parámetro.
• Llamar a this() o super() después de otra línea (siempre deben ir primero).`
          },
          {
            h: "Mini ejercicio guiado",
            p: `Crea una clase Producto con:
• id (int), nombre (String), precio (double).
• Constructores: vacío, (id,nombre), (id,nombre,precio).
• Usa this(...) para encadenar y evitar repetir asignaciones.
• Crea dos instancias distintas y muestra sus valores en consola.`,
            code: `class Producto {
  int id;
  String nombre;
  double precio;

  Producto() {
    this(0, "SIN NOMBRE", 0.0);
  }

  Producto(int id, String nombre) {
    this(id, nombre, 0.0);
  }

  Producto(int id, String nombre, double precio) {
    this.id = id;
    this.nombre = nombre;
    this.precio = precio;
  }
}

public class Main {
  public static void main(String[] args) {
    Producto a = new Producto();
    Producto b = new Producto(101, "Teclado", 89_900);
    System.out.println(a.id + " - " + a.nombre + " - " + a.precio);
    System.out.println(b.id + " - " + b.nombre + " - " + b.precio);
  }
}`,
            lang: "java"
          },
          {
            h: "Preguntas típicas de examen",
            p: `1) ¿Un constructor puede devolver un valor?
→ No, no tiene tipo de retorno.

2) ¿Qué pasa con el constructor por defecto si defino uno con parámetros?
→ Deja de generarse automáticamente; debes crearlo explícitamente si lo necesitas.

3) ¿Para qué sirve this(...)?
→ Para llamar a otro constructor de la misma clase (debe estar en la primera línea).

4) ¿Para qué sirve super(...)?
→ Para llamar al constructor de la superclase y preparar la herencia.

5) ¿Qué se ejecuta primero: this(...) o super(...)?
→ Solo puedes usar uno y debe ser la primera línea del constructor. Si no pones nada, se inserta super() por defecto.`
          }
        ]}
        resources={[
          { label: "Oracle: Clases y objetos (constructores)", href: "https://docs.oracle.com/javase/tutorial/java/javaOO/constructors.html" },
          { label: "Guía de sobrecarga en Java", href: "https://docs.oracle.com/javase/tutorial/java/javaOO/methods.html#overloading" }
        ]}
      />

      <Footer />
    </>
  );
}
