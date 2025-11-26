import Navbar from "../../components/Navbar";
import Footer from "../../components/Footer";
import TopicLayout from "../../components/TopicLayout";

export default function Listas() {
  return (
    <>
      <Navbar />

      <TopicLayout
        title="Listas en Java"
        intro="En Java, las listas son estructuras dinámicas que permiten almacenar y manipular colecciones de elementos. A diferencia de los arreglos (arrays), las listas pueden crecer o reducirse en tamaño durante la ejecución del programa. Se implementan principalmente a través de la interfaz List del paquete java.util."
        imgSrc="https://cdn-wcsm.alura.com.br/2025/04/imagen-1-1.png"
        videoSrc="https://www.youtube.com/embed/MT77xTj76xE?si=Po7PGxvEwH43wo84"
        sections={[
          {
            h: "¿Qué es una Lista?",
            p: `Una lista es una colección ordenada que puede contener elementos duplicados. Permite acceder a los elementos por su índice y modificar su contenido fácilmente.
            
Java proporciona varias implementaciones de la interfaz List, siendo las más comunes:
• ArrayList
• LinkedList
• Vector (menos utilizada hoy en día)`,
          },
          {
            h: "Importar y crear una lista",
            p: `Para usar listas en Java debemos importar la clase correspondiente del paquete java.util.`,
            code: `import java.util.ArrayList;

public class EjemploLista {
  public static void main(String[] args) {
    // Crear una lista de tipo String
    ArrayList<String> nombres = new ArrayList<>();

    // Agregar elementos
    nombres.add("Ana");
    nombres.add("Luis");
    nombres.add("Carlos");

    // Mostrar los elementos
    System.out.println(nombres);
  }
}`,
            lang: "java"
          },
          {
            h: "Operaciones comunes con Listas",
            p: `Las listas permiten muchas operaciones útiles para manipular datos:`,
            code: `import java.util.ArrayList;

class OperacionesLista {
  public static void main(String[] args) {
    ArrayList<Integer> numeros = new ArrayList<>();

    // Agregar elementos
    numeros.add(10);
    numeros.add(20);
    numeros.add(30);

    // Acceder por índice
    System.out.println("Primer número: " + numeros.get(0));

    // Modificar un valor
    numeros.set(1, 25);

    // Eliminar un elemento
    numeros.remove(0);

    // Tamaño de la lista
    System.out.println("Tamaño: " + numeros.size());

    // Recorrer la lista
    for (int n : numeros) {
      System.out.println(n);
    }
  }
}`,
            lang: "java"
          },
          {
            h: "ArrayList vs LinkedList",
            p: `Ambas clases implementan la interfaz List, pero tienen diferencias en rendimiento según el tipo de operación:

• ArrayList: mejor para búsquedas rápidas y acceso por índice.
• LinkedList: mejor para inserciones o eliminaciones frecuentes en el medio de la lista.`,
            code: `import java.util.*;

public class Comparacion {
  public static void main(String[] args) {
    List<String> arrayList = new ArrayList<>();
    List<String> linkedList = new LinkedList<>();

    arrayList.add("Uno");
    arrayList.add("Dos");

    linkedList.add("A");
    linkedList.add("B");

    System.out.println("ArrayList: " + arrayList);
    System.out.println("LinkedList: " + linkedList);
  }
}`,
            lang: "java"
          },
          {
            h: "Recorrer listas con forEach o streams",
            p: `Desde Java 8 podemos recorrer listas de forma más moderna y legible usando forEach o expresiones lambda.`,
            code: `import java.util.*;

public class ForEachEjemplo {
  public static void main(String[] args) {
    List<String> frutas = Arrays.asList("Manzana", "Banano", "Naranja");

    // forEach tradicional
    frutas.forEach(fruta -> System.out.println(fruta));

    // Usando Streams
    frutas.stream()
          .filter(f -> f.startsWith("M"))
          .forEach(System.out::println);
  }
}`,
            lang: "java"
          },
          {
            h: "¿Cuándo usar Listas?",
            p: `Las listas son ideales cuando:
• No conoces el número exacto de elementos.
• Necesitas agregar o eliminar datos dinámicamente.
• Requieres recorrer los datos en orden.
• Deseas aprovechar las utilidades del framework Collections de Java.`,
          },
          {
            h: "Preguntas típicas de examen",
            p: `1. ¿Cuál es la diferencia entre un Array y un ArrayList?
→ Un array tiene tamaño fijo, un ArrayList es dinámico.

2. ¿Puede una lista contener valores nulos?
→ Sí, puede contener null.

3. ¿ArrayList y LinkedList implementan la misma interfaz?
→ Sí, ambas implementan List.

4. ¿Qué ventaja tiene LinkedList sobre ArrayList?
→ Inserciones y eliminaciones más rápidas en posiciones intermedias.`
          }
        ]}
        resources={[
          { label: "Documentación oficial de Oracle sobre List", href: "https://docs.oracle.com/javase/8/docs/api/java/util/List.html" },
          { label: "Guía de ArrayList - GeeksForGeeks", href: "https://www.geeksforgeeks.org/arraylist-in-java/" },
        ]}
      />

      <Footer />
    </>
  );
}