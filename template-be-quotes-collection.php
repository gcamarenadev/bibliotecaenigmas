<?php
/**
 * Template Name:     Biblioteca Enigmas - Page Quotes Collection
 * Theme URI:         https://github.com/gcamarenaprog/bibliotecaenigmas
 * Description Theme: Sahifa theme personalized for bibliotecaenigmas.com website!
 * Author:            Guillermo Camarena
 * Author URL:        http://gcamarenaprog.com
 * Path:              /
 * File name:         template-be-quotes-collection.php
 * Description:       This file shows quotes collection page.
 * Date:              29-09-2026 :)
 */
?>

<?php get_header(); ?>
<?php tie_breadcrumbs(); ?>
<?php tie_setPostViews(); ?>

  <!-- Blockquote day /-->
<?php get_template_part('library/framework/blocks/quotes/welcome'); ?>

  <!-- List quotes /-->
<?php get_template_part('library/framework/blocks/quotes/search'); ?>

  <!--Statements-->
<?php get_template_part('library/framework/blocks/statements/cards'); ?>

<?php get_footer(); ?>