<?php
/**
 * Template Name:      Biblioteca Enigmas
 * Theme URI:          https://github.com/gcamarenaprog/bibliotecaenigmas
 * Description Theme:  Sahifa theme personalized for bibliotecaenigmas.com website!
 * Author:             Guillermo Camarena
 * Author URL:         http://gcamarenaprog.com
 * Path:               /library/framework/blocks/book/single/
 * File name:          author.php
 * Description:        This file shows the author section of the single book page.
 * Date:               17-10-2026 :)
 */
?>

<section>
  <div class="tb-main-block">

    <!-- Folder box -->
    <div class="tb-folder">
      <span></span>
    </div>

    <div class="tb-content">

      <!-- Title -->
      <section>
        <h1 class="tb-h1-right">
        <span class="tb-span-title">
          AUTOR</span>
        </h1>
      </section>

      <hr>

      <!-- Content -->
      <section>
        <?php function tie_author_box_($avatar = true, $social = true, $name = false, $user_id = false)
        {
          if ($avatar) : ?>

            <!-- Gravatar -->
            <div class="author-avatar">
              <?php echo get_avatar(get_the_author_meta('user_email', $user_id), 90); ?>
            </div>

          <?php endif; ?>

          <!-- Description -->
          <div class="author-description">
            <?php if (!empty($name)) : ?>
              <h3><a href="<?php echo get_author_posts_url($user_id); ?>"><?php echo $name ?> </a></h3>
            <?php endif; ?>
            <?php the_author_meta('description', $user_id); ?>
          </div>

          <div class="clear"></div>

          <?php
        }

        ?>
        <?php tie_author_box_(); ?>

        <hr>
      </section>

    </div><!--/.tb-content-->

  </div><!--./tb-main-block-->
</section>