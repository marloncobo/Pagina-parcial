import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import TopicLayout from "../components/TopicLayout";

export default function Resources() {
  return (
    <>
      <Navbar />

      <TopicLayout
        title="Recursos de Aprendizaje: Java y Python"
        intro={`En esta sección encontrarás enlaces a documentación oficial, guías, videos y recursos educativos
para profundizar en los temas de Java y Python que se abordan en esta plataforma.`}
        imgSrc="https://cdn.openwebinars.net/media/featured_images/Frameworks-java.webp"
        videoSrc="https://www.youtube.com/embed/SI7O81GMG2A?si=WXN_jCGfdYwZdkVn"
        sections={[
          {
            h: "Recursos Generales de Java",
            p: `Estos recursos cubren desde los fundamentos de la programación orientada a objetos (POO)
hasta temas avanzados como hilos, serialización, interfaces y excepciones.`
          },
          {
            h: "Documentación y Guías",
            p: `• Documentación oficial de Oracle: todo sobre la API de Java y su sintaxis.  
• Guías prácticas y ejemplos paso a paso en sitios especializados.`
          },
          {
            h: "Videos recomendados",
            p: `• Cursos introductorios y avanzados en YouTube.  
• Demostraciones prácticas de conceptos como clases, herencia y manejo de listas.`
          },
          {
            h: "Recursos Generales de Python",
            p: `Aquí encontrarás materiales para aprender las estructuras de control, colecciones y fundamentos del lenguaje.`
          },
          {
            h: "Documentación y Tutoriales",
            p: `• Manual oficial de Python.org.  
• Tutoriales de W3Schools y Programiz con ejemplos interactivos.`
          }
        ]}
        resources={[
          // 🔹 Recursos Java
          { label: "Documentación oficial de Oracle - Java", href: "https://docs.oracle.com/javase/tutorial/" },
          { label: "Guía completa de GeeksForGeeks - Java", href: "https://www.geeksforgeeks.org/java/" },
          { label: "W3Schools - Java Tutorial", href: "https://www.w3schools.com/java/" },
          { label: "Curso de Java desde cero (YouTube)", href: "https://www.youtube.com/playlist?list=PLsyeobzWxl7rrvgG7MLNIMSTzVCDZZcT4" },
          { label: "Java API Reference (JDK 17+)", href: "https://docs.oracle.com/en/java/javase/17/docs/api/" },

          // 🔹 Recursos Python
          { label: "Documentación oficial de Python (en español)", href: "https://docs.python.org/es/3/tutorial/" },
          { label: "W3Schools - Tutorial de Python", href: "https://www.w3schools.com/python/" },
          { label: "Programiz - Python Learning", href: "https://www.programiz.com/python-programming" },
          { label: "Curso de Python desde cero (YouTube)", href: "https://www.youtube.com/playlist?list=PLU8oAlHdN5BkinrODGXCb5rG8CU2yX7nq" },
          { label: "Guía de Python para principiantes (Real Python)", href: "https://realpython.com/" },

          // 🔹 Recursos Específicos Java
          { label: "POO en Java - Oracle Docs", href: "https://docs.oracle.com/javase/tutorial/java/concepts/" },
          { label: "Clases y Objetos - W3Schools", href: "https://www.w3schools.com/java/java_classes.asp" },
          { label: "Métodos y Atributos - GeeksForGeeks", href: "https://www.geeksforgeeks.org/methods-in-java/" },
          { label: "Modificadores de Visibilidad - Oracle", href: "https://docs.oracle.com/javase/tutorial/java/javaOO/accesscontrol.html" },
          { label: "Encapsulamiento en Java - Programiz", href: "https://www.programiz.com/java-programming/encapsulation" },
          { label: "Constructores - W3Schools", href: "https://www.w3schools.com/java/java_constructors.asp" },
          { label: "Herencia y Agregación - GeeksForGeeks", href: "https://www.geeksforgeeks.org/inheritance-in-java/" },
          { label: "Interfaces y Clases Abstractas - Oracle", href: "https://docs.oracle.com/javase/tutorial/java/IandI/abstract.html" },
          { label: "Excepciones - Oracle Docs", href: "https://docs.oracle.com/javase/tutorial/essential/exceptions/" },
          { label: "Hilos en Java - Oracle Docs", href: "https://docs.oracle.com/javase/tutorial/essential/concurrency/" },
          { label: "Listas en Java (ArrayList, LinkedList) - Oracle Docs", href: "https://docs.oracle.com/javase/8/docs/api/java/util/List.html" },
          { label: "Enumeraciones - Oracle Docs", href: "https://docs.oracle.com/javase/tutorial/java/javaOO/enum.html" },
          { label: "JavaFX - Tutorial Oficial", href: "https://openjfx.io/" },
          { label: "Serialización - Oracle Docs", href: "https://docs.oracle.com/javase/8/docs/platform/serialization/spec/serialTOC.html" },

          // 🔹 Recursos Específicos Python
          { label: "Estructuras de Control - W3Schools", href: "https://www.w3schools.com/python/python_conditions.asp" },
          { label: "Colecciones (Listas, Tuplas, Diccionarios) - Programiz", href: "https://www.programiz.com/python-programming/list" },
          { label: "Curso completo de Python para principiantes - MoureDev (YouTube)", href: "https://www.youtube.com/watch?v=Kp4Mvapo5kc" }
        ]}
      />

      <Footer />
    </>
  );
}
