import Navbar from "../../components/Navbar";
import Footer from "../../components/Footer";
import TopicLayout from "../../components/TopicLayout";

export default function Excepciones() {
  return (
    <>
      <Navbar />

      <TopicLayout
        title="Excepciones en Java"
        intro="Una excepción es un evento anormal que ocurre durante la ejecución y altera el flujo normal del programa. Java usa un sistema de manejo de excepciones para detectar, propagar y manejar errores de forma estructurada y segura."
        imgSrc="https://i.ytimg.com/vi/4sq2S8YZAdg/maxresdefault.jpg"
        videoSrc="https://www.youtube.com/embed/VHy6xFXJ1Rw?si=3T-4n7sWXcEq7PMZ"
        sections={[
          {
            h: "Jerarquía esencial de excepciones",
            p: `En Java, todas las excepciones derivan de Throwable.
• Error: problemas graves del entorno/VM (no debes capturarlos normalmente).
• Exception: condiciones que una app puede querer manejar.
   ├─ Checked (verificadas): se deben manejar o declarar con throws.
   └─ Unchecked (RuntimeException): errores de programación (null, índices, formato).`
          },
          {
            h: "Checked vs Unchecked (diferencias y ejemplos)",
            p: `Checked (verificadas):
• Obligan a try/catch o throws en la firma.
• Ejemplos: IOException, SQLException, ParseException.

Unchecked (no verificadas):
• Extienden RuntimeException.
• No obligan a capturarlas: NullPointerException, IndexOutOfBoundsException, NumberFormatException.

Regla práctica: checked = condiciones recuperables esperadas; unchecked = errores de lógica/validación que deben corregirse.`
          },
          {
            h: "try / catch / finally: flujo básico",
            p: `Estructura para capturar y manejar excepciones. finally se ejecuta siempre (haya o no excepción), útil para liberar recursos.`,
            code: `try {
  int x = Integer.parseInt("123");
  System.out.println("OK: " + x);
} catch (NumberFormatException e) {
  System.out.println("Formato inválido: " + e.getMessage());
} finally {
  System.out.println("Siempre se ejecuta (limpieza de recursos).");
}`,
            lang: "java"
          },
          {
            h: "Múltiples catch y orden de captura",
            p: `Coloca los catch de más específico a más general (polimorfismo).`,
            code: `try {
  String s = null;
  System.out.println(s.length()); // NPE
} catch (NullPointerException e) {
  System.out.println("Accediste a null");
} catch (RuntimeException e) {
  System.out.println("Otra unchecked");
} catch (Exception e) {
  System.out.println("Cualquier otra Exception");
}`,
            lang: "java"
          },
          {
            h: "Multi-catch (Java 7+)",
            p: `Útil cuando varias excepciones se manejan igual (y no tienen relación padre-hijo).`,
            code: `try {
  Files.readAllLines(Path.of("datos.txt")); // IOException
  Integer.parseInt("abc"); // NumberFormatException
} catch (java.io.IOException | NumberFormatException e) {
  System.out.println("Problema de IO o de formato: " + e.getClass().getSimpleName());
}`,
            lang: "java"
          },
          {
            h: "throw vs throws (no confundir)",
            p: `throw: lanza una excepción en un punto específico del código.
throws: declara que un método puede lanzar una o más excepciones (checked) y que el llamador debe manejarlas.`,
            code: `// throw: lanzar explícitamente
void validarEdad(int edad) {
  if (edad < 0) throw new IllegalArgumentException("Edad inválida");
}

// throws: declarar que el método puede fallar con una checked
void cargarArchivo(String ruta) throws java.io.IOException {
  var contenido = java.nio.file.Files.readString(java.nio.file.Path.of(ruta));
  System.out.println(contenido);
}`,
            lang: "java"
          },
          {
            h: "try-with-resources (AutoCloseable)",
            p: `Para recursos que deben cerrarse (archivos, conexiones). Cierra automáticamente al salir del bloque, incluso con excepción.`,
            code: `import java.io.BufferedReader;
import java.io.FileReader;
import java.io.IOException;

public void leerPrimeraLinea(String ruta) throws IOException {
  try (BufferedReader br = new BufferedReader(new FileReader(ruta))) {
    System.out.println(br.readLine());
  } // br.close() se llama solo
}`,
            lang: "java"
          },
          {
            h: "Excepciones personalizadas",
            p: `Crea tus propias excepciones para representar errores de negocio de forma expresiva. Decide si serán checked (extiende Exception) o unchecked (extiende RuntimeException).`,
            code: `// Checked (obliga a manejar/propagar)
class SaldoInsuficienteException extends Exception {
  public SaldoInsuficienteException(String msg) { super(msg); }
}

// Unchecked
class DatoInvalidoException extends RuntimeException {
  public DatoInvalidoException(String msg) { super(msg); }
}

class Cuenta {
  private double saldo = 100.0;

  public void debitar(double monto) throws SaldoInsuficienteException {
    if (monto <= 0) throw new DatoInvalidoException("Monto inválido");
    if (monto > saldo) throw new SaldoInsuficienteException("Saldo insuficiente");
    saldo -= monto;
  }
}`,
            lang: "java"
          },
          {
            h: "Encadenamiento de causas (cause) y logging",
            p: `Preserva el contexto original cuando encapsulas una excepción en otra. Úsalo con cuidado para no perder la traza.`,
            code: `try {
  cargarArchivo("config.yml");
} catch (java.io.IOException e) {
  throw new IllegalStateException("No se pudo inicializar la app", e); // causa
}

// Imprimir traza completa:
e.printStackTrace(); // en consola
// O usa un logger (mejor en proyectos reales)`,
            lang: "java"
          },
          {
            h: "Buenas prácticas",
            p: `• No captures Exception genérica salvo que realmente lo necesites (y vuelve a lanzar si no puedes recuperarte).
• No silencies excepciones (catch vacío). Al menos registra/loggea.
• Valida temprano (precondiciones) para evitar lanzar excepciones tarde.
• Usa mensajes claros y contextuales.
• Prefiere try-with-resources para manejar recursos.
• Lanza unchecked para errores de programación; checked para condiciones recuperables.`
          },
          {
            h: "Errores comunes de examen",
            p: `• Confundir throw (lanza) con throws (declara).
• Capturar primero la excepción padre y después la hija (compila mal).
• Olvidar finally cuando necesitas liberar un recurso si no usas try-with-resources.
• Propagar una checked sin declararla con throws.
• Convertir todo en RuntimeException (pierdes contrato y robustez).`
          },
          {
            h: "Mini–ejercicio guiado",
            p: `Implementa una clase ArchivoServicio con:
• método leerLinea(String ruta) que devuelva la primera línea usando try-with-resources y lance IOException.
• método leerEntero(String ruta) que use leerLinea y convierta el valor a int, manejando NumberFormatException con un mensaje útil.
• Demuestra su uso desde main, capturando las checked adecuadamente.`,
            code: `import java.io.*;
import java.nio.file.*;

class ArchivoServicio {
  public String leerLinea(String ruta) throws IOException {
    try (BufferedReader br = Files.newBufferedReader(Path.of(ruta))) {
      return br.readLine();
    }
  }

  public int leerEntero(String ruta) throws IOException {
    String linea = leerLinea(ruta);
    try {
      return Integer.parseInt(linea);
    } catch (NumberFormatException e) {
      throw new IllegalArgumentException("El archivo no contiene un entero válido: '" + linea + "'", e);
    }
  }
}

public class Main {
  public static void main(String[] args) {
    ArchivoServicio svc = new ArchivoServicio();
    try {
      int valor = svc.leerEntero("datos.txt");
      System.out.println("Valor leído: " + valor);
    } catch (IOException e) {
      System.out.println("Error de IO: " + e.getMessage());
    } catch (IllegalArgumentException e) {
      System.out.println("Dato inválido: " + e.getMessage());
      // e.getCause() -> NumberFormatException original
    }
  }
}`,
            lang: "java"
          },
          {
            h: "Preguntas típicas de examen (con respuestas)",
            p: `1) ¿Cuál es la diferencia entre excepciones checked y unchecked?
→ Checked: el compilador obliga a manejarlas (try/catch o throws). Ej: IOException, SQLException.
→ Unchecked: derivan de RuntimeException y no obligan a manejarse. Ej: NullPointerException, NumberFormatException.

2) ¿Cuál es la diferencia entre throw y throws?
→ throw: lanza una excepción manualmente en el código.
→ throws: declara que el método puede lanzar excepciones y quien lo llama debe decidir cómo manejarlas.

3) ¿Para qué sirve finally? ¿Siempre se ejecuta?
→ finally se ejecuta siempre (salvo System.exit o apagado abrupto). Se usa para liberar recursos.

4) ¿Qué es try-with-resources y qué requiere?
→ Maneja el cierre automático de recursos. Requiere objetos que implementen AutoCloseable.

5) ¿Cuándo usar excepciones personalizadas checked y cuándo unchecked?
→ Checked cuando se espera que quien use el método deba manejar la situación.
→ Unchecked cuando la situación indica un error de programación que debe corregirse.`
        }
        ]}
        resources={[
          { label: "Oracle: Handling Errors with Exceptions", href: "https://docs.oracle.com/javase/tutorial/essential/exceptions/" },
          { label: "try-with-resources (Oracle)", href: "https://docs.oracle.com/javase/tutorial/essential/exceptions/tryResourceClose.html" },
          { label: "Guía oficial: Creación de excepciones", href: "https://docs.oracle.com/javase/tutorial/essential/exceptions/creating.html" }
        ]}
      />

      <Footer />
    </>
  );
}
