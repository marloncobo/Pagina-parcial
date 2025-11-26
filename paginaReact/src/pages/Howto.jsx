import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import TopicLayout from "../components/TopicLayout";

export default function Howto() {
  return (
    <>
      <Navbar />

      <TopicLayout
        title="Instalación de Java y Python"
        intro="Antes de comenzar con la programación, es importante instalar y configurar correctamente los entornos de desarrollo de Java y Python. A continuación, encontrarás una guía paso a paso para cada uno."
        imgSrc="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTK_geEBFLU-smI_Cmn4MwoD8lJ6yR576nNSQ&s"
        videoSrc="https://www.youtube.com/embed/8cm1x4bC610"
        sections={[
          {
            h: "Instalar Java (JDK)",
            p: `Java requiere el Kit de Desarrollo de Java (JDK) para compilar y ejecutar programas. Sigue estos pasos para instalarlo correctamente:`,
            code: `1. Ingresa al sitio oficial:
   https://adoptium.net/

2. Descarga la versión más reciente del JDK para tu sistema operativo (Windows, macOS o Linux).

3. Instala el archivo descargado con las opciones por defecto.

4. Verifica la instalación abriendo una terminal (CMD o PowerShell) y ejecutando:
   java -version

Si ves la versión de Java, ¡la instalación fue exitosa!`,
            lang: "text"
          },
          {
            h: "Configurar el entorno de Java",
            p: `Puedes programar en Java desde varios entornos. Las opciones más populares son:`,
            code: `• Visual Studio Code (instala la extensión "Extension Pack for Java")
• IntelliJ IDEA (versión Community o Ultimate)
• Eclipse IDE

Una vez instalado el entorno, crea tu primer archivo "HolaMundo.java" para comprobar que todo funcione.`,
            lang: "text"
          },
          {
            h: "Instalar Python",
            p: `Python es un lenguaje muy accesible y fácil de configurar. A continuación los pasos para su instalación:`,
            code: `1. Ingresa a:
   https://www.python.org/downloads/

2. Descarga la versión recomendada para tu sistema operativo.

3. Durante la instalación, marca la casilla:
   "Add Python to PATH"

4. Una vez completado, abre una terminal y escribe:
   python --version
   o
   py --version

Si ves una versión, ¡Python está instalado correctamente!`,
            lang: "text"
          },
          {
            h: "Configurar el entorno de Python",
            p: `Existen múltiples opciones para programar en Python, dependiendo de tus preferencias:`,
            code: `• Visual Studio Code (instala la extensión "Python")
• PyCharm
• Thonny (recomendado para principiantes)
• Jupyter Notebook (para ciencia de datos)`,
            lang: "text"
          },
          {
            h: "Probar tus primeras líneas de código",
            p: `Puedes verificar tus instalaciones con un pequeño programa de ejemplo:`,
            code: `// Java - Hola Mundo
public class HolaMundo {
  public static void main(String[] args) {
    System.out.println("Hola Mundo desde Java!");
  }
}

// Python - Hola Mundo
print("Hola Mundo desde Python!")`,
            lang: "text"
          }
        ]}
        resources={[
          { label: "Descargar JDK (Adoptium)", href: "https://adoptium.net/" },
          { label: "Descargar Python", href: "https://www.python.org/downloads/" },
          { label: "Tutorial oficial de Oracle - Instalación de Java", href: "https://docs.oracle.com/javase/tutorial/getStarted/" },
          { label: "Documentación oficial de Python", href: "https://docs.python.org/3/" }
        ]}
      />

      <Footer />
    </>
  );
}
