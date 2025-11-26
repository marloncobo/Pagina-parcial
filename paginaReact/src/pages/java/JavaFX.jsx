import Navbar from "../../components/Navbar";
import Footer from "../../components/Footer";
import TopicLayout from "../../components/TopicLayout";

export default function JavaFXTopic() {
  return (
    <>
      <Navbar />

      <TopicLayout
        title="JavaFX en Java: Interfaces Gráficas Modernas"
        intro={`JavaFX es el toolkit moderno de Java para construir interfaces gráficas (GUI) ricas, 
con soporte para FXML, CSS, programación reactiva con propiedades observables, multimedia, 
gráficos y más. Es el sucesor natural de Swing y facilita una arquitectura limpia (MVC/MVP/MVVM).`}
        imgSrc="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTNTIGGsIM_7ctJsGE9ma5dURErmZtar1bHMw&s"
        videoSrc="https://www.youtube.com/embed/e8E0S8ZQJ9k"
        sections={[
          {
            h: "Arquitectura básica: Stage, Scene y Nodes",
            p: `En JavaFX, una app se compone de:
• Stage: la ventana principal (y posibles ventanas secundarias).
• Scene: el contenedor de la jerarquía de nodos.
• Nodes: todo lo que ves (layouts, botones, texto, imágenes) es un Node.
Ciclo de vida: start(Stage) → mostrar escena → (opcional) stop().`,
            code: `import javafx.application.Application;
import javafx.scene.Scene;
import javafx.scene.control.Label;
import javafx.stage.Stage;

public class HolaFX extends Application {
  @Override
  public void start(Stage stage) {
    Label label = new Label("¡Hola JavaFX!");
    Scene scene = new Scene(label, 320, 200);
    stage.setTitle("Demo");
    stage.setScene(scene);
    stage.show();
  }

  public static void main(String[] args) {
    launch(args);
  }
}`,
            lang: "java"
          },
          {
            h: "Layouts más usados (contenedores)",
            p: `Para ordenar componentes se usan layouts:
• HBox/VBox: horizontal/vertical.
• BorderPane: top/left/center/right/bottom.
• GridPane: rejilla (filas/columnas).
• StackPane/AnchorPane/FlowPane: apilado, anclado, flujo.
Combina layouts para lograr interfaces responsivas.`,
            code: `// Ejemplo con BorderPane + VBox
import javafx.scene.layout.*;
import javafx.scene.control.*;
import javafx.geometry.Insets;

BorderPane root = new BorderPane();

VBox menu = new VBox(10, new Button("Inicio"), new Button("Cursos"), new Button("Contacto"));
menu.setPadding(new Insets(10));
root.setLeft(menu);

Label contenido = new Label("Contenido principal");
root.setCenter(contenido);

Scene scene = new Scene(root, 640, 400);`,
            lang: "java"
          },
          {
            h: "Controles y eventos (handlers y lambdas)",
            p: `Los controles (Button, TextField, TableView, etc.) disparan eventos.
Puedes registrar handlers con lambdas. Usa validación y deshabilita/activa elementos según estado.`,
            code: `Button btn = new Button("Calcular");
TextField input = new TextField();
Label out = new Label();

btn.setOnAction(e -> {
  String s = input.getText();
  out.setText("Ingresaste: " + s);
});`,
            lang: "java"
          },
          {
            h: "FXML + Controladores (MVC limpio)",
            p: `FXML permite describir la UI en XML y separarla de la lógica (controlador).
• Archivo .fxml define la jerarquía de nodos.
• Controlador Java maneja eventos y estado.
• FXMLLoader carga el FXML y hace inyección de @FXML.`,
            code: `// sample.fxml
<?xml version="1.0" encoding="UTF-8"?>
<?import javafx.scene.layout.*?>
<?import javafx.scene.control.*?>
<VBox xmlns="http://javafx.com/javafx/17" xmlns:fx="http://javafx.com/fxml"
      fx:controller="com.app.SampleController" spacing="12" stylesheets="@styles.css" alignment="CENTER" prefWidth="400">
  <Label text="Login" styleClass="title"/>
  <TextField fx:id="txtUser" promptText="Usuario"/>
  <PasswordField fx:id="txtPass" promptText="Contraseña"/>
  <Button text="Entrar" onAction="#onLogin"/>
  <Label fx:id="lblStatus"/>
</VBox>

// SampleController.java
package com.app;
import javafx.fxml.FXML;
import javafx.scene.control.*;

public class SampleController {
  @FXML private TextField txtUser;
  @FXML private PasswordField txtPass;
  @FXML private Label lblStatus;

  @FXML
  private void onLogin() {
    boolean ok = "admin".equals(txtUser.getText()) && "1234".equals(txtPass.getText());
    lblStatus.setText(ok ? "✔ Acceso concedido" : "✖ Credenciales inválidas");
  }
}

// Carga del FXML (por ejemplo, en start)
Parent root = FXMLLoader.load(getClass().getResource("/sample.fxml"));
Scene scene = new Scene(root);`,
            lang: "xml"
          },
          {
            h: "Estilos con CSS (temas y aspectos visuales)",
            p: `JavaFX usa CSS para estilos (clases y pseudo-clases). 
Aplica hojas con scene.getStylesheets().add(...) o en FXML con stylesheets.
Puedes usar variables, sombras, esquinas redondeadas y hover/focus.`,
            code: `/* styles.css */
.root { -fx-font-family: "Segoe UI"; }
.title { -fx-font-size: 22px; -fx-font-weight: bold; }
.button {
  -fx-padding: 8 14;
  -fx-background-radius: 10;
}
.button:hover { -fx-opacity: 0.9; }`,
            lang: "css"
          },
          {
            h: "Propiedades observables y binding (reactividad)",
            p: `El corazón “reactivo” de JavaFX son las propiedades (SimpleStringProperty, SimpleIntegerProperty, etc.) 
y el binding: sincroniza UI y modelo automáticamente.`,
            code: `import javafx.beans.property.*;
import javafx.scene.control.*;

class Persona {
  private final StringProperty nombre = new SimpleStringProperty();
  public StringProperty nombreProperty() { return nombre; }
  public String getNombre() { return nombre.get(); }
  public void setNombre(String n) { nombre.set(n); }
}

// En la UI:
Persona p = new Persona();
TextField tf = new TextField();
Label lbl = new Label();

tf.textProperty().bindBidirectional(p.nombreProperty());
lbl.textProperty().bind(p.nombreProperty().concat(" (usuario)"));`,
            lang: "java"
          },
          {
            h: "TableView con modelos JavaFX (ejemplo completo)",
            p: `TableView muestra listas observables con columnas que leen propiedades del modelo.`,
            code: `import javafx.collections.*;
import javafx.scene.control.*;
import javafx.beans.property.*;

public class Alumno {
  private final StringProperty nombre = new SimpleStringProperty();
  private final IntegerProperty edad = new SimpleIntegerProperty();
  public Alumno(String n, int e){ nombre.set(n); edad.set(e); }
  public StringProperty nombreProperty(){ return nombre; }
  public IntegerProperty edadProperty(){ return edad; }
}

TableView<Alumno> tabla = new TableView<>();
TableColumn<Alumno, String> cNombre = new TableColumn<>("Nombre");
cNombre.setCellValueFactory(data -> data.getValue().nombreProperty());

TableColumn<Alumno, Number> cEdad = new TableColumn<>("Edad");
cEdad.setCellValueFactory(data -> data.getValue().edadProperty());

tabla.getColumns().addAll(cNombre, cEdad);
ObservableList<Alumno> datos = FXCollections.observableArrayList(
  new Alumno("Ana", 20), new Alumno("Luis", 22)
);
tabla.setItems(datos);`,
            lang: "java"
          },
          {
            h: "Concurrencia: Task, Service y Platform.runLater",
            p: `No bloquees el hilo de UI. Para tareas largas usa Task/Service y actualiza la UI con 
Platform.runLater o propiedades del Task (message, progress).`,
            code: `import javafx.concurrent.Task;
import javafx.application.Platform;

Task<Void> tarea = new Task<>() {
  @Override protected Void call() throws Exception {
    for (int i=1; i<=5; i++) {
      Thread.sleep(500);
      updateMessage("Paso " + i);
      updateProgress(i, 5);
    }
    return null;
  }
};

Label estado = new Label();
ProgressBar barra = new ProgressBar();

estado.textProperty().bind(tarea.messageProperty());
barra.progressProperty().bind(tarea.progressProperty());

tarea.setOnSucceeded(e -> Platform.runLater(() -> estado.setText("Completado")));
new Thread(tarea).start();`,
            lang: "java"
          },
          {
            h: "Multimedia e imágenes (ImageView, MediaPlayer)",
            p: `Carga imágenes con ImageView y audio/vídeo con Media/MediaPlayer (requiere rutas válidas y codecs del sistema).`,
            code: `import javafx.scene.image.Image;
import javafx.scene.image.ImageView;
import javafx.scene.media.*;

ImageView iv = new ImageView(new Image(getClass().getResource("/logo.png").toExternalForm()));
iv.setFitWidth(120);
iv.setPreserveRatio(true);

// Audio
Media media = new Media(getClass().getResource("/sonidos/click.mp3").toExternalForm());
MediaPlayer player = new MediaPlayer(media);
player.play();`,
            lang: "java"
          },
          {
            h: "Navegación: múltiples escenas o cambiar vistas",
            p: `Puedes cambiar de Scene en el Stage o cambiar el contenido del root. 
Con FXML, suele cargarse otra vista y reemplazar el centro de un BorderPane.`,
            code: `// Cambiar la Scene completa
Scene login = new Scene(FXMLLoader.load(getClass().getResource("/login.fxml")));
Scene dashboard = new Scene(FXMLLoader.load(getClass().getResource("/dashboard.fxml")));
stage.setScene(dashboard);

// O reemplazar solo el centro de un BorderPane
BorderPane root = (BorderPane) stage.getScene().getRoot();
Parent nuevaVista = FXMLLoader.load(getClass().getResource("/reportes.fxml"));
root.setCenter(nuevaVista);`,
            lang: "java"
          },
          {
            h: "Módulos y arranque (module-info y VM options)",
            p: `Con Java 11+ usa JavaFX modular (libs externas). 
Errores comunes: "Module javafx.controls not found".
Soluciones:
1) Añadir las libs de JavaFX al --module-path y --add-modules en ejecución.
2) Declarar módulos en module-info.java.`,
            code: `// module-info.java
module com.app {
  requires javafx.controls;
  requires javafx.fxml;
  requires javafx.graphics;
  // añade los módulos que uses: javafx.media, javafx.web, etc.

  opens com.app to javafx.fxml;
  exports com.app;
}

/*
Si ejecutas desde IDE:
--module-path "C:\\javafx\\lib" --add-modules javafx.controls,javafx.fxml
En Gradle/Maven puedes declarar las dependencias de JavaFX (por ejemplo, con org.openjfx).
*/`,
            lang: "java"
          },
          {
            h: "Buenas prácticas y patrones (MVC/MVP/MVVM)",
            p: `• Separa vista (FXML), controlador (eventos) y modelo (propiedades).
• Evita lógica pesada en controladores: usa servicios.
• Propiedades/binding para sincronizar estado.
• CSS/temas para consistencia visual.
• Pruebas unitarias del modelo y servicios.`
          },
          {
            h: "Preguntas típicas de examen",
            p: `1. ¿Diferencias entre Stage, Scene y Node?
2. ¿Cómo se integran FXML y el controlador? (anotar @FXML, fx:controller, FXMLLoader)
3. ¿Qué es una propiedad observable y para qué sirve el binding?
4. ¿Cómo evitar bloquear la UI en tareas largas? (Task/Service)
5. ¿Cómo se aplican estilos en JavaFX? (CSS, stylesheets y styleClass)
6. ¿Qué hace Platform.runLater y cuándo usarlo?
7. ¿Cómo organizarías un proyecto JavaFX con MVC/MVVM?`
          },
          {
            h: "Solución de errores frecuentes (rápido)",
            p: `• java.lang.module.FindException: agrega --module-path y --add-modules o configura dependencias de JavaFX.
• ClassNotFoundException al cargar FXML: revisa rutas /resources y getResource("/...").
• NullPointer en @FXML: faltan fx:id en FXML o no se cargó con FXMLLoader.
• UI congelada: estás bloqueando el hilo JavaFX; usa Task/Service.`
          }
        ]}
        resources={[
          { label: "Sitio oficial OpenJFX (docs y descargas)", href: "https://openjfx.io" },
          { label: "Tutorial de JavaFX (Oracle)", href: "https://docs.oracle.com/javase/8/javase-clienttechnologies.htm" },
          { label: "Guía de FXML y FXMLLoader", href: "https://openjfx.io/javadoc/17/javafx.fxml/javafx/fxml/FXMLLoader.html" },
          { label: "ControlsFX (controles extra)", href: "https://controlsfx.github.io/" }
        ]}
      />

      <Footer />
    </>
  );
}
