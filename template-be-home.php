<?php
/**
 * Template Name:     Biblioteca Enigmas - Home Page
 * Theme URI:         https://github.com/gcamarenaprog/bibliotecaenigmas
 * Description Theme: Sahifa theme personalized for bibliotecaenigmas.com website!
 * Author:            Guillermo Camarena
 * Author URL:        http://gcamarenaprog.com
 * Path:              /library/framework/blocks/home/
 * File name:         template-be-home.php
 * Description:       This file shows home page.
 * Date:              28-09-2026 :)
 */
?>

<?php require_once(get_template_directory() . '/header.php'); ?>
  <nav id="crumbs">
    <a href="https://bibliotecaenigmas.com/">
      <span class="fa fa-home" aria-hidden="true"></span>
      Inicio
    </a>
  </nav>
<?php tie_setPostViews() ?>

  <section>

    <!-- Welcome /-->
    <?php get_template_part('library/framework/blocks/home/welcome'); ?>

    <!-- Last on library /-->
    <?php get_template_part('library/framework/blocks/home/books'); ?>

    <!-- Last on newspaper archives /-->
    <?php get_template_part('library/framework/blocks/home/multimedia'); ?>

    <!-- Last posts of fortean blog /-->
    <?php get_template_part('library/framework/blocks/home/fortean-blog'); ?>

    <!-- Last posts of fortean mexican blog /-->
    <?php get_template_part('library/framework/blocks/home/fortean-mexican-blog'); ?>

    <!-- Last posts of writer blog /-->
    <?php get_template_part('library/framework/blocks/home/writer-blog'); ?>

    <!-- Last stories of writer blog /-->
    <?php get_template_part('library/framework/blocks/home/stories'); ?>

    <!-- Blockquote day /-->
    <?php get_template_part('library/framework/blocks/home/blockquote-day'); ?>

    <!-- Statments about UFO /-->
    <?php get_template_part('library/framework/blocks/home/statements'); ?>

  </section>

<?php get_footer(); ?>