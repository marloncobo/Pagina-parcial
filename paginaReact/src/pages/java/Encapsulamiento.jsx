import Navbar from "../../components/Navbar";
import Footer from "../../components/Footer";
import TopicLayout from "../../components/TopicLayout";

export default function Encapsulamiento() {
  return (
    <>
      <Navbar />

      <TopicLayout
        title="Encapsulamiento en Java (Getters y Setters)"
        intro="El encapsulamiento es un pilar de la POO que consiste en ocultar los detalles internos de un objeto y exponer solo una interfaz segura para manipular su estado. En Java se implementa principalmente con modificadores de acceso (private, public, protected, default) y con métodos de acceso (getters y setters)."
        imgSrc="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSEKU-3rDvhXJHiU_BMXHRsCzVHG5_3xOchdQ&s"
        videoSrc="https://www.youtube.com/embed/te0F4Rr7P1k"
        sections={[
          {
            h: "¿Qué es el encapsulamiento y por qué importa?",
            p: `Encapsular significa proteger los datos internos de una clase para evitar usos incorrectos y permitir cambios sin romper el resto del sistema.
Beneficios:
• Controlas cómo se leen/escriben los atributos.
• Previenes estados inválidos (validando en setters).
• Puedes cambiar la implementación sin afectar a quien usa la clase.
• Reduces acoplamiento y aumentas mantenibilidad.`
          },
          {
            h: "Modificadores de acceso",
            p: `Java ofrece 4 niveles de acceso:
• private: solo accesible dentro de la misma clase (máxima protección).
• (default/paquete): accesible dentro del mismo paquete.
• protected: accesible en el mismo paquete y en subclases (incluso en otros paquetes con herencia).
• public: accesible desde cualquier parte.
Regla práctica: empieza con private para atributos y abre acceso solo cuando lo necesites.`
          },
          {
            h: "Patrón típico: atributos privados + getters/setters públicos",
            p: `La forma más común de encapsular es declarar los atributos como private y exponer métodos para leer (get) y modificar (set) con validaciones.`,
            code: `class CuentaBancaria {
  private String titular;  // oculto
  private double saldo;    // oculto

  public CuentaBancaria(String titular, double saldoInicial) {
    this.titular = titular;
    depositar(saldoInicial); // reutilizo validación
  }

  public String getTitular() {          // getter
    return titular;
  }

  public double getSaldo() {            // getter
    return saldo;
  }

  public void setTitular(String titular) { // setter con validación
    if (titular == null || titular.isBlank()) {
      throw new IllegalArgumentException("Titular inválido");
    }
    this.titular = titular;
  }

  public void depositar(double monto) { // método de negocio seguro
    if (monto <= 0) {
      throw new IllegalArgumentException("Monto debe ser positivo");
    }
    saldo += monto;
  }

  public boolean retirar(double monto) {
    if (monto <= 0 || monto > saldo) return false;
    saldo -= monto;
    return true;
  }
}`,
            lang: "java"
          },
          {
            h: "Encapsular no es solo getters/setters: reglas de negocio",
            p: `Muchas veces es mejor NO exponer setters directos y, en su lugar, ofrecer métodos de negocio que garanticen coherencia del estado. Así evitas que dejen el objeto en estados inválidos.`,
            code: `// Evita:
public void setSaldo(double s) { this.saldo = s; } // rompe la lógica de negocio

// Prefiere:
public void depositar(double monto) { ... }
public boolean retirar(double monto) { ... }`,
            lang: "java"
          },
          {
            h: "Inmutabilidad (encapsulación al máximo)",
            p: `Una clase inmutable es aquella cuyo estado no cambia después de crearse.
Ventajas: es thread-safe por diseño, simple de razonar y evita estados inconsistentes.
Claves:
• Marca la clase como final (opcional).
• Atributos private y final.
• No expongas setters.
• Copia defensiva de objetos mutables en el constructor y getters.`,
            code: `final class Punto {
  private final int x;
  private final int y;

  public Punto(int x, int y) {
    this.x = x;
    this.y = y;
  }

  public int getX() { return x; }
  public int getY() { return y; }

  // Sin setters: inmutable
}`,
            lang: "java"
          },
          {
            h: "Copia defensiva y listas inmutables",
            p: `Si un atributo es una colección u objeto mutable, encapsula devolviendo copias o vistas inmutables para no exponer el estado interno.`,
            code: `class Curso {
  private final java.util.List<String> estudiantes = new java.util.ArrayList<>();

  public void agregar(String nombre) {
    estudiantes.add(nombre);
  }

  // Getter seguro (evita modificar la lista interna)
  public java.util.List<String> getEstudiantes() {
    return java.util.Collections.unmodifiableList(estudiantes);
  }
}`,
            lang: "java"
          },
          {
            h: "Encapsulación vs Abstracción",
            p: `• Encapsulación: oculta el “cómo” se implementa y protege los datos (modificadores de acceso + getters/setters + métodos de negocio).
• Abstracción: modela el “qué” hace un objeto, enfocándose en su interfaz y comportamiento (clases/ métodos abstractos, interfaces).
Ambos se complementan para construir software robusto.`
          },
          {
            h: "Errores comunes",
            p: `• Atributos public (rompe encapsulamiento).
• Getters que devuelven referencias mutables internas sin protección.
• Setters que permiten estados inválidos (no validar).
• Exponer más de lo necesario (principio de mínimo privilegio).`
          },
          {
            h: "Mini–ejercicio guiado",
            p: `Crea una clase Producto con:
• id (int), nombre (String), precio (double).
• Todos los atributos private.
• Constructor con validación (id>0, nombre no vacío, precio>=0).
• Solo getters. Para cambiar el precio, crea un método subirPrecio(double porcentaje) que no permita porcentajes negativos.
• Demuestra su uso en un main.`,
            code: `class Producto {
  private int id;
  private String nombre;
  private double precio;

  public Producto(int id, String nombre, double precio) {
    if (id <= 0) throw new IllegalArgumentException("id inválido");
    if (nombre == null || nombre.isBlank()) throw new IllegalArgumentException("nombre inválido");
    if (precio < 0) throw new IllegalArgumentException("precio inválido");
    this.id = id;
    this.nombre = nombre;
    this.precio = precio;
  }

  public int getId() { return id; }
  public String getNombre() { return nombre; }
  public double getPrecio() { return precio; }

  public void subirPrecio(double porcentaje) {
    if (porcentaje < 0) throw new IllegalArgumentException("porcentaje inválido");
    precio = precio * (1 + porcentaje / 100.0);
  }
}

public class Main {
  public static void main(String[] args) {
    Producto p = new Producto(10, "Mouse", 50000);
    p.subirPrecio(10); // 55,000
    System.out.println(p.getNombre() + " -> " + p.getPrecio());
  }
}`,
            lang: "java"
          },
          {
            h: "Preguntas típicas de examen",
            p: `1) ¿Qué es encapsular?
→ Ocultar los detalles internos y exponer una interfaz controlada.

2) ¿Por qué los atributos suelen ser private?
→ Para proteger el estado y forzar el uso de métodos controlados.

3) ¿Siempre debo crear getters y setters de todo?
→ No. Expón lo mínimo necesario; prioriza métodos de negocio.

4) ¿Qué es una clase inmutable?
→ Aquella cuyo estado no puede cambiar tras crearse.

5) ¿Cómo evitas exponer colecciones internas?
→ Devolviendo copias o vistas inmutables (unmodifiableList).`
          }
        ]}
        resources={[
          { label: "Oracle: Modificadores de acceso", href: "https://docs.oracle.com/javase/tutorial/java/javaOO/accesscontrol.html" },
          { label: "Oracle: Clases y objetos (encapsulación implícita)", href: "https://docs.oracle.com/javase/tutorial/java/javaOO/index.html" },
          { label: "Efective Java (resumen de inmutabilidad)", href: "https://jcip.net/annotations/doc/" }
        ]}
      />

      <Footer />
    </>
  );
}
