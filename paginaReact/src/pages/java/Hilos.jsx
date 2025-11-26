import Navbar from "../../components/Navbar";
import Footer from "../../components/Footer";
import TopicLayout from "../../components/TopicLayout";

export default function Hilos() {
  return (
    <>
      <Navbar />

      <TopicLayout
        title="Hilos (Threads) en Java"
        intro="Un hilo es una unidad de ejecución dentro de un programa. Permite que múltiples acciones sucedan en paralelo o sin bloquear el flujo principal. Entender cómo se crean, inician y sincronizan los hilos es clave para manejar tareas simultáneas y aprovechar los recursos del sistema."
        imgSrc="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTkWBAJMB1Pag9P-sQU-IFlC_8S2xbZgKZgsQ&s"
        videoSrc="https://www.youtube.com/embed/G4XzApE2x1M?si=-gNrrykS3l4Brh4M"
        sections={[
          {
            h: "¿Qué es un hilo?",
            p: `Un hilo representa un camino independiente de ejecución dentro de un programa. Un programa puede tener un solo hilo (flujo secuencial) o varios trabajando en paralelo. Esto permite hacer tareas como descargar, animar, calcular y responder al usuario al mismo tiempo.`
          },
          {
            h: "Crear un hilo extendiendo Thread",
            p: `Se puede crear un hilo creando una clase que extienda Thread y sobrescriba su método run(). El método run contiene el código que se ejecutará dentro del hilo. Para iniciarlo, se usa start() (no run()).`,
            code: `class MiHilo extends Thread {
  public void run() {                            // lo que hará el hilo
    System.out.println("Hilo ejecutándose...");
  }
}

MiHilo h = new MiHilo();
h.start(); // inicia el hilo (NO usar run() directamente)`,
            lang: "java"
          },
          {
            h: "Crear un hilo implementando Runnable",
            p: `También se puede crear un hilo implementando Runnable. Esta forma es preferida porque permite heredar de otras clases.`,
            code: `class Tarea implements Runnable {
  public void run() {
    System.out.println("Ejecutando tarea en un hilo");
  }
}

Thread hilo = new Thread(new Tarea());
hilo.start();`,
            lang: "java"
          },
          {
            h: "start() vs run() (muy importante)",
            p: `• run() solo ejecuta el código en el hilo actual.
• start() crea un hilo nuevo y dentro de él se llama automáticamente a run().

Usar run() en lugar de start() es un error muy común, especialmente en exámenes.`
          },
          {
            h: "Pausar y esperar hilos",
            p: `Existen métodos para controlar el flujo de los hilos.`,
            code: `Thread.sleep(1000); // pausa el hilo actual 1 segundo

hilo.join(); // espera a que 'hilo' termine antes de continuar`,
            lang: "java"
          },
          {
            h: "Condiciones de carrera (Race Conditions)",
            p: `Ocurren cuando varios hilos acceden y modifican una misma variable o recurso al mismo tiempo sin coordinación. Puede producir resultados inconsistentes y difíciles de reproducir.`
          },
          {
            h: "Sincronización con synchronized",
            p: `La palabra clave synchronized asegura que solo un hilo a la vez pueda ejecutar una sección crítica de código.`,
            code: `class Contador {
  private int valor = 0;

  public synchronized void incrementar() {    // sección crítica
    valor++;
  }

  public int obtener() { return valor; }
}`,
            lang: "java"
          },
          {
            h: "Ejemplo completo de problema de concurrencia",
            p: `Si varios hilos incrementan una misma variable sin sincronización, el resultado es incorrecto.`,
            code: `Contador c = new Contador();

Runnable tarea = () -> {
  for (int i = 0; i < 10000; i++) c.incrementar();
};

Thread t1 = new Thread(tarea);
Thread t2 = new Thread(tarea);
t1.start();
t2.start();

t1.join();
t2.join();

System.out.println(c.obtener()); // siempre 20000 gracias a synchronized`,
            lang: "java"
          },
          {
            h: "Similitud con la vida real",
            p: `Piensa en hilos como personas trabajando simultáneamente. Si comparten una misma herramienta sin reglas, pueden interferir entre sí y producir errores. synchronized actúa como un turno de uso para evitar conflictos.`
          },
          {
            h: "Preguntas típicas de examen (con respuestas)",
            p: `• ¿Qué diferencia hay entre start() y run()?
start() crea un hilo nuevo y ahí se ejecuta run(). run() solo ejecuta la tarea en el mismo hilo actual.

• ¿Qué es una condición de carrera?
Un error que ocurre cuando varios hilos modifican un recurso compartido sin coordinación.

• ¿Qué hace synchronized?
Permite que solo un hilo a la vez ejecute una sección crítica, evitando inconsistencias.

• ¿Cuál es la ventaja de implementar Runnable en lugar de extender Thread?
Runnable permite heredar de otra clase y separa la lógica de ejecución del mecanismo de hilo.

• ¿Para qué sirve join()?
Para esperar a que un hilo termine antes de continuar con la ejecución.`
          }
        ]}
        resources={[
          { label: "Documentación oficial de Concurrencia", href: "https://docs.oracle.com/javase/tutorial/essential/concurrency/" }
        ]}
      />

      <Footer />
    </>
  );
}
