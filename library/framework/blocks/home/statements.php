<?php

/**
 * Template Name:      Biblioteca Enigmas
 * Theme URI:          https://github.com/gcamarenaprog/bibliotecaenigmas
 * Description Theme:  Sahifa theme personalized for bibliotecaenigmas.com website!
 * Author:             Guillermo Camarena
 * Author URL:         http://gcamarenaprog.com
 * Path:               /library/framework/blocks/home/
 * File name:          statments.php
 * Description:        This file shows statments section on the home page.
 * Date:               02-10-2026 :)
 */
?>

<?php
global $wpdb;

$postId = get_the_ID();

# Get the last 10 quotes
$listQuotes = $wpdb->get_results("SELECT * FROM  {$wpdb->prefix}befrases ORDER BY RAND() DESC LIMIT 10", ARRAY_A);
$author = '';
$quote = '';

# Get length array
$length = count($listQuotes);

# Get author and quote with randomize number
if ($length == 0) { // If there are no quotes.
  echo '<p class="text-center">No hay frases para mostrar.</p>';
} elseif ($length == 1) { // If there is a quote.
  foreach ($listQuotes as $key => $value) {
    $quote = $value['befrases_quote'];
    $author = $value['befrases_author'];
    $authorExtra = $value['befrases_author_extra'];
    $nameOfAuthor = getWriterNameWithWriterId($author);
    foreach ($nameOfAuthor as $key => $value) {
      $author = $value['befrases_aut_name'];
    }
  }
} else { // If there is one or more quotes
  $randomNumber = rand(0, $length - 1);
  foreach ($listQuotes as $key => $value) {
    if ($key == $randomNumber) {
      $quote = $value['befrases_quote'];
      $author = $value['befrases_author'];
      $authorExtra = $value['befrases_author_extra'];
      $nameOfAuthor = getWriterNameWithWriterId($author);
      foreach ($nameOfAuthor as $key => $value) {
        $author = $value['befrases_aut_name'];
      }
    }
  }
}

# Prepare author extra information
if ($authorExtra == 'Sin información.') {
  $authorExtra = '';
} else {
  $authorExtra = ', ' . $authorExtra;
}

# Remove the character "\" from the strings
$quote = stripslashes($quote);
$author = stripslashes($author);
$authorExtra = stripslashes($authorExtra);

?>

<section>
  <div class="tb-main-block">

    <!-- Folder box -->
    <div class="tb-folder">
      <span></span>
    </div>

    <div class="tb-content">

      <!-- Title /-->
      <h1 class="tb-h1-left">
      <span class="tb-span-title">
        DECLARACIONES</span>
      </h1>

      <hr>

      <!-- Blockquote /-->
      <section>
        <blockquote>
          <p>"Vi estructuras, no formaciones naturales, no rocas que casualmente parecen geométricas.
            Estructuras artificiales, antiguas, muy antiguas... En las tierras altas, estábamos al otro
            lado de una cresta, fuera de la vista directa desde la Tierra. Habíamos conducido el rover
            unos 6 km desde el módulo lunar. Se suponía que debíamos recoger muestras de un cráter específico,
            pero vi algo en el horizonte. Geométrico, demasiado regular para ser natural. Se lo comenté a John.
            «Él también lo vio» <br><strong>—Charles M. Duke Jr., en una entrevista de 2019 en AMERICAN IDOL DILL
              AIR.</strong></p>
        </blockquote>
      </section>

      <hr>

      <!-- Button-->
      <section>
        <div class="text-right">
          <a title="Ir a declaraciones y frases sobre el fenómeno OVNI"
             href="https://bibliotecaenigmas.com/declaraciones-y-frases-sobre-el-fenomeno-ovni-uap/"
             class="tb-button">INGRESAR</a>
        </div>
      </section>

    </div><!--/.tb-content-->
  </div><!--/.tb-box-->
</section>