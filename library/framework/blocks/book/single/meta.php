<?php
/**
 * Template Name:      Biblioteca Enigmas
 * Theme URI:          https://github.com/gcamarenaprog/bibliotecaenigmas
 * Description Theme:  Sahifa theme personalized for bibliotecaenigmas.com website!
 * Author:             Guillermo Camarena
 * Author URL:         http://gcamarenaprog.com
 * Path:               /library/framework/blocks/book/single/
 * File name:          meta.php
 * Description:        This file shows the header section of the single book page.
 * Date:               22-11-2026 :)
 */
?>

<?php
global $post;

$metaGenres = '';
$metaViews = '';

# Get genres
$metaGenres = get_the_term_list($post->ID, 'genre', '', ', ', '');
if (!$metaGenres) {
  $metaGenres = 'Sin género';
}

# Get views
$text = __ti('Views');
$metaViews = tie_views($text);
?>

<section>

  <p class="post-meta">

    <!-- Genres /-->
    <span><i class="fa-solid fa-arrow-down-a-z"></i><?php echo $metaGenres ?></span><br>

    <!-- Date /-->
    <?php tie_get_time() ?><br>

    <!-- Views /-->
    <?php
    $text = __ti('Views');
    echo tie_views($text);
    ?>

  </p>

  <div class="clear"></div>

</section>