import Navbar from "../../components/Navbar";
import Footer from "../../components/Footer";
import TopicLayout from "../../components/TopicLayout";

export default function Enum() {
  return (
    <>
      <Navbar />

      <TopicLayout
        title="Enum en Java"
        intro="Un enum (enumeración) define un conjunto finito y constante de valores con nombre. Es útil para modelar estados, tipos y categorías (p. ej., DíasDeLaSemana, RolUsuario, Prioridad). Los enum en Java son clases especiales: pueden tener atributos, métodos, constructores (privados) e incluso implementar interfaces."
        imgSrc="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQSoQJWc5xd_lZmEwTksn2HLVN3U_9BbqoCAQ&s"
        videoSrc="https://www.youtube.com/embed/khY9QhgL5S8?si=lGRoi2-1PMwMzZdE"
        sections={[
          {
            h: "Definición básica de enum",
            p: `Un enum declara constantes separadas por comas. Por convención, los nombres de las constantes van en MAYÚSCULAS. Cada constante es una instancia única del enum.`,
            code: `enum Dia {
  LUNES, MARTES, MIERCOLES, JUEVES, VIERNES, SABADO, DOMINGO
}

// Uso:
Dia d = Dia.LUNES;
System.out.println(d);       // LUNES
System.out.println(d.name()); // "LUNES"
System.out.println(d.ordinal()); // 0 (posición)`,
            lang: "java"
          },
          {
            h: "Atributos, constructor y métodos en enum",
            p: `Los enum pueden tener atributos y métodos. El constructor siempre es privado/implícitamente privado y se invoca al cargar las constantes. Útil para asociar datos a cada constante.`,
            code: `enum Prioridad {
  BAJA(1), MEDIA(2), ALTA(3), CRITICA(4);

  private final int nivel;

  // Constructor (siempre privado)
  Prioridad(int nivel) {
    this.nivel = nivel;
  }

  public int getNivel() {
    return nivel;
  }

  @Override
  public String toString() {
    return name() + "(nivel=" + nivel + ")";
  }
}

// Uso:
System.out.println(Prioridad.ALTA.getNivel()); // 3
System.out.println(Prioridad.CRITICA);        // CRITICA(nivel=4)`,
            lang: "java"
          },
          {
            h: "Switch con enum (clásico y expresión switch)",
            p: `Los enum funcionan perfectamente con switch. Desde versiones recientes, también puedes usar la expresión switch para devolver valores.`,
            code: `enum Estado { NUEVO, EN_PROCESO, COMPLETADO, CANCELADO }

// Switch clásico
void imprimirMensaje(Estado e) {
  switch (e) {
    case NUEVO:       System.out.println("Pendiente por iniciar"); break;
    case EN_PROCESO:  System.out.println("Trabajando..."); break;
    case COMPLETADO:  System.out.println("Listo ✔"); break;
    case CANCELADO:   System.out.println("Cancelado ✖"); break;
  }
}

// Expresión switch (Java 14+)
String icono(Estado e) {
  return switch (e) {
    case NUEVO       -> "🟡";
    case EN_PROCESO  -> "🟠";
    case COMPLETADO  -> "🟢";
    case CANCELADO   -> "🔴";
  };
}`,
            lang: "java"
          },
          {
            h: "Métodos útiles: values(), valueOf(), compareTo(), name(), ordinal()",
            p: `• values(): devuelve un array con todas las constantes.\n• valueOf(String): parsea por nombre exacto (lanza IllegalArgumentException si no coincide).\n• compareTo(): compara por orden de declaración.\n• name(): nombre literal de la constante.\n• ordinal(): índice (evita depender de él para lógica de negocio).`,
            code: `for (Prioridad p : Prioridad.values()) {
  System.out.println(p.name() + " -> " + p.getNivel());
}

Prioridad x = Prioridad.valueOf("ALTA"); // OK
// Prioridad y = Prioridad.valueOf("alta"); // ERROR: sensible a mayúsculas

System.out.println(Prioridad.BAJA.compareTo(Prioridad.CRITICA)); // < 0`,
            lang: "java"
          },
          {
            h: "Comportamiento por-constante (métodos abstractos en enum)",
            p: `Cada constante puede tener su propia implementación de un método (similar a una clase anónima). Útil cuando cada valor requiere un comportamiento distinto.`,
            code: `enum Operacion {
  SUMA {
    @Override public double aplicar(double a, double b) { return a + b; }
    @Override public String simbolo() { return "+"; }
  },
  RESTA {
    @Override public double aplicar(double a, double b) { return a - b; }
    @Override public String simbolo() { return "-"; }
  },
  MULTIPLICACION {
    @Override public double aplicar(double a, double b) { return a * b; }
    @Override public String simbolo() { return "*"; }
  },
  DIVISION {
    @Override public double aplicar(double a, double b) { return a / b; }
    @Override public String simbolo() { return "/"; }
  };

  public abstract double aplicar(double a, double b);
  public abstract String simbolo();
}

// Uso:
double r = Operacion.MULTIPLICACION.aplicar(6, 7); // 42`,
            lang: "java"
          },
          {
            h: "Implementar interfaces con enum",
            p: `Un enum puede implementar interfaces (pero no extender clases). Esto te permite unificar comportamientos y polimorfismo.`,
            code: `interface Accion {
  void ejecutar();
}

enum Tarea implements Accion {
  GUARDAR { public void ejecutar() { System.out.println("Guardando..."); }},
  IMPRIMIR { public void ejecutar() { System.out.println("Imprimiendo..."); }},
  SALIR { public void ejecutar() { System.out.println("Saliendo..."); }};
}

// Uso
for (Accion a : Tarea.values()) a.ejecutar();`,
            lang: "java"
          },
          {
            h: "Colecciones especializadas: EnumSet y EnumMap",
            p: `Para trabajar con conjuntos o mapas cuyas claves son enum, existen estructuras de alto rendimiento y muy eficientes en memoria.`,
            code: `import java.util.EnumSet;
import java.util.EnumMap;

enum Permiso { LEER, ESCRIBIR, EJECUTAR }

EnumSet<Permiso> permisos = EnumSet.of(Permiso.LEER, Permiso.ESCRIBIR);
permisos.add(Permiso.EJECUTAR); // rápido y eficiente

enum Rol { INVITADO, USUARIO, ADMIN }
EnumMap<Rol, String> descripciones = new EnumMap<>(Rol.class);
descripciones.put(Rol.ADMIN, "Acceso total");
descripciones.put(Rol.USUARIO, "Acceso estándar");`,
            lang: "java"
          },
          {
            h: "Buenas prácticas y consejos",
            p: `• Usa enum para dominios cerrados y bien definidos (estados, tipos, roles, prioridades).\n• No dependas de ordinal() para lógica; si cambia el orden, rompes el código.\n• Si necesitas datos asociados, agrega campos y getters.\n• Si cada constante hace algo diferente, usa métodos abstractos por-constante.\n• Prefiere EnumSet/EnumMap sobre HashSet/HashMap cuando las claves son enum.`
          },
          {
            h: "Errores comunes",
            p: `• Usar strings “mágicos” en vez de enum (pierdes seguridad de tipos).\n• Parsear con valueOf sin validar (puede lanzar excepción si la cadena no coincide).\n• Exponer ordinal() a la base de datos (cambios de orden rompen integridad); guarda el name() o un código propio.\n• Olvidar que el constructor es privado y no puedes instanciar con new.`
          },
          {
            h: "Mini–ejercicio guiado",
            p: `Crea un enum Moneda con {COP, USD, EUR} y un método convertirA(double monto, Moneda destino) que convierta usando tasas fijas internas del enum. Demuestra su uso en un main.`,
            code: `enum Moneda {
  COP(1.0),     // base
  USD(4100.0),  // 1 USD = 4100 COP (ejemplo fijo)
  EUR(4500.0);  // 1 EUR = 4500 COP

  private final double aCop; // factor a COP

  Moneda(double aCop) {
    this.aCop = aCop;
  }

  public double convertirA(double monto, Moneda destino) {
    // paso 1: monto -> COP
    double enCop = monto * this.aCop;
    // paso 2: COP -> destino
    return enCop / destino.aCop;
  }
}

public class Main {
  public static void main(String[] args) {
    double usd = Moneda.COP.convertirA(200000, Moneda.USD);
    System.out.printf("200000 COP son %.2f USD%n", usd);
  }
}`,
            lang: "java"
          },
          {
            h: "Preguntas típicas de examen",
            p: `1) ¿Qué es un enum y para qué se usa?\n→ Tipo especial para representar un conjunto fijo de constantes con nombre.\n\n2) ¿Puede un enum tener atributos, métodos y constructor?\n→ Sí, el constructor es privado; puedes definir getters y lógica.\n\n3) ¿Se puede usar switch con enum?\n→ Sí, es un caso de uso típico.\n\n4) ¿Qué son EnumSet y EnumMap?\n→ Colecciones optimizadas para trabajar con enum.\n\n5) ¿Por qué es mala idea usar ordinal() en la BD?\n→ Porque depende del orden de declaración; si cambia, rompes el mapeo. Guarda name() o un código estable.`
          }
        ]}
        resources={[
          { label: "Oracle: Enum Types", href: "https://docs.oracle.com/javase/tutorial/java/javaOO/enum.html" },
          { label: "Oracle: EnumSet", href: "https://docs.oracle.com/javase/8/docs/api/java/util/EnumSet.html" },
          { label: "Oracle: EnumMap", href: "https://docs.oracle.com/javase/8/docs/api/java/util/EnumMap.html" }
        ]}
      />

      <Footer />
    </>
  );
}
