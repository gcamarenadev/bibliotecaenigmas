<?php
/**
 * Template Name:     Biblioteca Enigmas - Page Statements Collection
 * Theme URI:         https://github.com/gcamarenaprog/bibliotecaenigmas
 * Description Theme: Sahifa theme personalized for bibliotecaenigmas.com website!
 * Author:            Guillermo Camarena
 * Author URL:        http://gcamarenaprog.com
 * Path:              /
 * File name:         template-be-quotes-statements.php
 * Description:       This file shows statements collection page.
 * Date:              05-10-2026 :)
 */
?>

<?php get_header(); ?>
<?php tie_breadcrumbs(); ?>
<?php tie_setPostViews(); ?>

<!--Welcome-->
<?php get_template_part('library/framework/blocks/statements/welcome'); ?>

<!--Cards-->
<?php get_template_part('library/framework/blocks/statements/cards'); ?>

<?php get_sidebar(); ?>
<?php get_footer(); ?>
