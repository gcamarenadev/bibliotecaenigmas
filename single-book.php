<?php
/**
 * Template Name:      Biblioteca Enigmas - Single book
 * Theme URI:          https://github.com/gcamarenaprog/bibliotecaenigmas
 * Description Theme:  Sahifa theme personalized for bibliotecaenigmas.com website!
 * Author:             Guillermo Camarena
 * Author URL:         http://gcamarenaprog.com
 * Path:               root
 * File name:          single-book.php
 * Description:        This file shows single book page.
 * Date:               17-10-2026 :)
 */

$postId = null;
$category = null;
$parentCategoryId = null;
$sidebarHidden = null;
$postId = get_the_ID();

$sidebarHidden = get_post_meta($post->ID, 'be_theme_sidebar');

// Determines the page width if the sidebar is hidden or not.
if (isset($sidebarHidden[0])) {
  $sidebarHidden = 'yes';
  $classContent = ' style:"width:100%;" ';
} else {
  $sidebarHidden = 'no';
  $classContent = ' class="content" ';
}
?>

<?php get_header(); ?>
<?php tie_breadcrumbs(); ?>
<?php tie_setPostViews(); ?>

<?php if (!have_posts()) : ?>
  <div <?php echo $classContent; ?> >
    <?php get_template_part('framework/parts/not-found'); ?>
  </div>
<?php endif; ?>

<div <?php echo $classContent; ?> >

  <!-- Content and share /-->
  <article>
    <div <?php post_class('post-listing'); ?> id="the-post" style="margin-bottom: 35px !important;">

      <div class="post-inner">

        <!-- Meta -->
        <?php get_template_part('library/framework/blocks/book/single/meta'); ?>

        <!-- Title -->
        <?php get_template_part('library/framework/blocks/book/single/title'); ?>

        <!-- Image and data -->
        <div class="row_ justify_-content-center align_-items-center pt10 pb10">

          <!--/Image-->
          <div class="col_xl-5 col_-lg-5 col_-md-5 col_-sm-5 col_-12 text-center">
            <?php get_template_part('library/framework/blocks/book/single/thumbnail'); ?>
          </div>

          <!--/Data-->
          <div class="col_xl-7 col_-lg-7 col_-md-7 col_-sm-7 col_-12 text-center">
            <?php get_template_part('library/framework/blocks/book/single/data'); ?>
          </div>

        </div><!--./row-->

        <!-- Content /-->
        <div class="entry">

          <article>

            <hr style="border-bottom: 1px solid #000000 !important; margin-bottom: 20px !important; overflow: hidden !important; clear: both !important;">
            <!-- Sinopsis /-->
            <h2 style="text-align: center; color: white; font-weight: normal;">
              <span style="background-color: black; padding-top: 5px; padding-left: 5px; padding-right: 5px;">SINOPSIS</span>
            </h2>

            <!-- Content /-->
            <?php the_content(); ?>

            <!-- Tables /-->
            <?php if ($postId == 21667): ?>

              <!-- Arthur C. Clarke - EMM /-->
              <?php get_template_part('library/framework/blocks/book/descriptions/description-arthur-cc-emm'); ?>

            <?php elseif ($postId == 26252): ?>

              <!-- Arthur C. Clarke - EMPE /-->
              <?php get_template_part('library/framework/blocks/book/descriptions/description-arthur-cc-empe'); ?>

            <?php elseif ($postId == 26230): ?>

              <!-- Arthur C. Clarke - EMU /-->
              <?php get_template_part('library/framework/blocks/book/descriptions/description-arthur-cc-emu'); ?>


            <?php elseif ($postId == 24799): ?>

              <!-- La escóbula de la brújula /-->
              <?php get_template_part('library/framework/blocks/book/descriptions/description-escobula-de-la-brujula'); ?>

            <?php elseif ($postId == 19762): ?>

              <!-- Cuarto Milenio /-->
              <?php get_template_part('library/framework/blocks/book/descriptions/description-cuarto-milenio'); ?>

            <?php elseif ($postId == 19774): ?>

              <!-- TVN Chile, OVNI /-->
              <?php get_template_part('library/framework/blocks/book/descriptions/description-tvn-chile-ovni'); ?>


            <?php elseif ($postId == 26387): ?>

              <!-- Netflix, El enigma extraterrestre /-->
              <?php get_template_part('library/framework/blocks/book/descriptions/description-netflix-el-enigma-extraterrestre'); ?>

            <?php elseif ($postId == 21515): ?>

              <!-- Canal Infinito, Latinoamérica, Historia perdida /-->
              <?php get_template_part('library/framework/blocks/book/descriptions/description-canal-infinito-mu'); ?>

            <?php elseif ($postId == 24478): ?>

              <!-- Paradig+ XXI /-->
              <?php get_template_part('library/framework/blocks/book/descriptions/description-paradig+'); ?>

            <?php else: ?>
              <!-- Nothing -->
            <?php endif; ?>

            <!-- Pagination /-->
            <?php wp_link_pages(array('before' => '<div class="page-link">' . __ti('Pages:'), 'after' => '</div>')); ?>

            <hr style="border-bottom: 1px solid #000000 !important; margin-bottom: 20px !important; overflow: hidden !important; clear: both !important;">

            <!-- Edit link /-->
            <?php edit_post_link(__ti('Edit'), '<span class="edit-link">', '</span>'); ?>

          </article>

        </div><!--/.entry-->

        <!-- Share -->
        <?php if ((tie_get_option('share_post') && empty($get_meta["tie_hide_share"][0])) || (!empty($get_meta["tie_hide_share"][0]) && $get_meta["tie_hide_share"][0] == 'no'))
          get_template_part('library/framework/blocks/book/single/share');
        ?>

      </div><!--/.post-inner-->

      <div class="clear"></div>

    </div><!--/.post-listing-->
  </article>

  <!-- Author /-->
  <?php if (tie_get_option('post_authorbio')) : ?>
    <?php get_template_part('library/framework/blocks/common/author'); ?>
  <?php endif; ?>

  <!-- Navigation /-->
  <?php if (tie_get_option('post_nav')) : ?>
    <?php get_template_part('library/framework/blocks/book/single/navigation'); ?>
  <?php endif; ?>

  <!-- Related books box /-->
  <?php get_template_part('library/framework/blocks/book/single/related'); ?>

  <!-- Check also -->
  <?php get_template_part('library/framework/blocks/book/single/check-also'); ?>

  <div class="clear"></div>
</div><!--/.content-->

<!-- Sidebar -->
<?php if ($sidebarHidden != 'yes') {
  get_sidebar('genres');
}
?>

<!-- Footer /-->
<?php get_footer(); ?>


