import Navbar from "../../components/Navbar";
import Footer from "../../components/Footer";
import TopicLayout from "../../components/TopicLayout";

export default function Serializacion() {
  return (
    <>
      <Navbar />

      <TopicLayout
        title="Serialización en Java"
        intro="La serialización en Java es el proceso mediante el cual un objeto se convierte en una secuencia de bytes para poder almacenarlo o transmitirlo a través de una red. Luego, puede reconstruirse (deserializarse) para recuperar el objeto original. Es muy útil cuando se desea guardar el estado de un programa o enviar objetos entre sistemas."
        imgSrc="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSLj-feuZGuKouQ9ynfoT2q1Gldm3mHyuSmyA&s"
        videoSrc="https://www.youtube.com/embed/EX0_plIjumM?si=yXZBDSF_CHDd_uMy"
        sections={[
          {
            h: "¿Qué es la serialización?",
            p: `Serializar significa **convertir un objeto en una secuencia de bytes**. 
Esta secuencia puede almacenarse en un archivo, base de datos o enviarse a través de una red. 
Más tarde, esa secuencia puede **deserializarse** para volver a convertirla en un objeto idéntico al original.`,
            code: `// Ejemplo visual
Objeto (Java) → [Serialización] → Archivo .ser (bytes)
Archivo .ser → [Deserialización] → Objeto (Java)`
          },
          {
            h: "Interfaz Serializable",
            p: `En Java, para poder serializar un objeto, la clase debe implementar la interfaz **java.io.Serializable**. 
Esta interfaz es una marca (no tiene métodos), y le indica a la JVM que los objetos de esa clase pueden convertirse a bytes.`,
            code: `import java.io.Serializable;

public class Persona implements Serializable {
  String nombre;
  int edad;

  public Persona(String nombre, int edad) {
    this.nombre = nombre;
    this.edad = edad;
  }
}`,
            lang: "java"
          },
          {
            h: "Ejemplo: Serializar un objeto",
            p: `Veamos un ejemplo completo de cómo guardar un objeto en un archivo usando **ObjectOutputStream**.`,
            code: `import java.io.FileOutputStream;
import java.io.ObjectOutputStream;
import java.io.IOException;

public class GuardarObjeto {
  public static void main(String[] args) {
    Persona p = new Persona("Carlos", 28);

    try (ObjectOutputStream salida = new ObjectOutputStream(new FileOutputStream("persona.ser"))) {
      salida.writeObject(p); // Serializa el objeto
      System.out.println("Objeto guardado correctamente.");
    } catch (IOException e) {
      e.printStackTrace();
    }
  }
}`,
            lang: "java"
          },
          {
            h: "Ejemplo: Deserializar un objeto",
            p: `Para leer nuevamente el objeto, se usa **ObjectInputStream**. 
El proceso inverso reconstruye el objeto original desde el archivo.`,
            code: `import java.io.FileInputStream;
import java.io.ObjectInputStream;
import java.io.IOException;
import java.io.ClassNotFoundException;

public class LeerObjeto {
  public static void main(String[] args) {
    try (ObjectInputStream entrada = new ObjectInputStream(new FileInputStream("persona.ser"))) {
      Persona p = (Persona) entrada.readObject(); // Deserializa el objeto
      System.out.println("Nombre: " + p.nombre);
      System.out.println("Edad: " + p.edad);
    } catch (IOException | ClassNotFoundException e) {
      e.printStackTrace();
    }
  }
}`,
            lang: "java"
          },
          {
            h: "Importante: serialVersionUID",
            p: `Cada clase serializable debe tener un identificador único llamado **serialVersionUID**.  
Este número garantiza que la clase usada al serializar y deserializar sean compatibles.  
Si no se define, Java lo genera automáticamente, pero es buena práctica declararlo manualmente.`,
            code: `private static final long serialVersionUID = 1L;`,
            lang: "java"
          },
          {
            h: "Campos transitorios",
            p: `Si no deseas que un atributo se guarde durante la serialización, puedes marcarlo como **transient**.  
Esto evita que se incluya en el archivo serializado.`,
            code: `class Usuario implements Serializable {
  String nombre;
  transient String contraseña; // No se guarda

  Usuario(String n, String c) {
    nombre = n;
    contraseña = c;
  }
}`,
            lang: "java"
          },
          {
            h: "Ventajas de la serialización",
            p: ` Permite almacenar objetos complejos fácilmente.  
 Facilita el envío de datos por red.  
 Simplifica el guardado del estado de una aplicación (como sesiones o configuraciones).`
          },
          {
            h: "Desventajas o precauciones",
            p: ` Puede generar problemas de compatibilidad si cambian las clases entre versiones.  
 No es seguro para datos sensibles (debe combinarse con cifrado).  
 No es ideal para grandes volúmenes de información (usa bases de datos en esos casos).`
          },
          {
            h: "Resumen rápido",
            p: `• **Serializable** → Interfaz que permite serializar objetos.  
• **ObjectOutputStream / ObjectInputStream** → Clases que manejan la escritura y lectura.  
• **serialVersionUID** → Identificador de versión de la clase.  
• **transient** → Evita que un atributo sea serializado.`
          },
          {
            h: "Preguntas comunes de examen",
            p: `1 ¿Qué hace la interfaz Serializable?  
→ Permite que los objetos de una clase se conviertan a bytes.  

2 ¿Qué pasa si una clase no implementa Serializable?  
→ Al intentar serializar, se lanza una excepción NotSerializableException.  

3 ¿Qué hace la palabra clave transient?  
→ Excluye un atributo del proceso de serialización.`
          }
        ]}
        resources={[
          { label: "Documentación oficial de Oracle: Serializable", href: "https://docs.oracle.com/javase/8/docs/api/java/io/Serializable.html" },
          { label: "Artículo sobre Serialización en Java (GeeksForGeeks)", href: "https://www.geeksforgeeks.org/serialization-in-java/" }
        ]}
      />

      <Footer />
    </>
  );
}