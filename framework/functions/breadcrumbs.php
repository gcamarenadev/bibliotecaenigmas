<?php
/**
 * Template Name:      Biblioteca Enigmas
 * Theme URI:          https://github.com/gcamarenaprog/bibliotecaenigmas
 * Description Theme:  Sahifa theme personalized for bibliotecaenigmas.com website!
 * Author:             Guillermo Camarena
 * Author URL:         http://gcamarenaprog.com
 * Path:               /template/framework/functions
 * File name:          breadcrumbs.php
 * Description:        This file has the breadcrumbs generator function
 * Date:               28-04-2026
 */
?>

<?php
defined('ABSPATH') || exit; // Exit if accessed directly

if (!function_exists('tie_breadcrumbs')) {

  function tie_breadcrumbs()
  {

    $queried_object = get_queried_object(); // @be_changed
    $taxonomy = get_query_var('taxonomy');

    // If the breadcrumbs is disabled OR is hidden on mobiles
    if (!tie_get_option('breadcrumbs')) {
      return;
    }

    // breadcrumbs
    $delimiter = tie_get_option('breadcrumbs_delimiter') ? wp_kses_post(tie_get_option('breadcrumbs_delimiter')) : '&raquo;';
    $delimiter = '<span class="delimiter">' . $delimiter . '</span>';
    $home_icon = '<span class="fa fa-home" aria-hidden="true"></span>';
    $home_text = __ti('Home');
    $before = '<span class="current">';
    $after = '</span>';
    $breadcrumbs = array();

    // bbPress breadcrumbs
    if (function_exists('is_bbpress') && is_bbpress() && (!function_exists('is_buddypress') || (function_exists('is_buddypress') && !is_buddypress()))) {

      add_filter('bbp_no_breadcrumb', '__return_false');

      $args = array(
        'before' => '<nav id="crumbs" class="bbp-breadcrumb">',
        'after' => '</nav>',
        'sep' => $delimiter,
        'sep_before' => '',
        'sep_after' => '',
        'home_text' => $home_icon . ' ' . $home_text,
        'current_before' => $before,
        'current_after' => $after,
      );

      echo bbp_get_breadcrumb($args);
    } // WordPress breadcrumbs
    elseif (!is_home() && !is_front_page() || is_paged()) {

      $post = get_post();
      $home_url = esc_url(home_url('/'));
      $postId = $post->ID;

      // Home
      $breadcrumbs[] = array(
        'url' => $home_url,
        'name' => $home_text,
        'icon' => $home_icon,
      );


      $slug = $post->post_name; // No delete
      $parent = $queried_object->parent; // No delete
      $termTaxonomyId = $queried_object->term_taxonomy_id; // No delete
      $categoryId = get_queried_object(); // No delete
      $categoryId = $categoryId->cat_ID; // No delete

//      echo $termTaxonomyId;
//      echo '<br>';
//      echo '<br>';
//      echo '<br>';
//      echo '<br>';
//      echo '<br>';

//      echo $categoryId;
//
//
//      $categories = get_the_category($postId);
//
//      echo $postId;
//      echo '<br>';
//      echo $slug;
//      echo '<br>';
//      echo $parent;
//      echo '<br>';
//      echo $termTaxonomyId;
//      echo '<br>';
//      echo $taxonomy;
//      echo '<br>';
//     // print_r($categories);
//
//      $category = get_queried_object();
//      echo $category->name;
//      echo '<br>';
//      echo $category->description;
//
//
//      echo '<pre>';
//      // print_r($queried_object);
//print_r($category);
//      echo '</pre>';
//      echo '<br>';
//      echo '<br>';
//      echo '<br>';
//      echo '<br>';
//
//      echo get_post_type();
//
//      echo '<br>';
//      echo '<br>';
//      echo '<br>';


      /**
       * Book section -------------------------------------------------------------------------------
       */

      // Genres of book
      if ($parent === 1804) {
        $breadcrumbs[] = array(
          'url' => 'https://bibliotecaenigmas.com/books/',
          'name' => 'Libros',
        );
      }

      // Collections
      if ($termTaxonomyId === 825 || $termTaxonomyId === 298 || $termTaxonomyId === 603) {
        $breadcrumbs[] = array(
          'url' => '#',
          'name' => 'Colecciones',
        );
      }


      // Encyclopedias collection
      if ($parent === 298) {
        $breadcrumbs[] = array(
          'url' => '#',
          'name' => 'Colecciones',
        );
        $breadcrumbs[] = array(
          'url' => 'https://bibliotecaenigmas.com/genre/colecciones-de-enciclopedias/',
          'name' => 'Enciclopedias',
        );
      }

      // Books collections
      if ($parent === 603) {
        $breadcrumbs[] = array(
          'url' => '#',
          'name' => 'Colecciones',
        );
        $breadcrumbs[] = array(
          'url' => 'https://bibliotecaenigmas.com/genre/colecciones-de-libros/',
          'name' => 'Libros',
        );
      }

      // Magazines collection
      if ($parent === 825) {
        $breadcrumbs[] = array(
          'url' => '#',
          'name' => 'Colecciones',
        );

        $breadcrumbs[] = array(
          'url' => 'https://bibliotecaenigmas.com/genre/colecciones-de-revistas/',
          'name' => 'Revistas',
        );
      }


      // Pages
      if ($postId === 18288) {
        $breadcrumbs[] = array(
          'url' => 'https://bibliotecaenigmas.com/books/',
          'name' => 'Libros',
        );
      }

      // Pages: Searches
      if ($postId === 20904 || $postId === 17841 || $postId === 15359 || $postId === 15363 || $postId === 15364) {
        $breadcrumbs[] = array(
          'url' => 'https://bibliotecaenigmas.com/books/',
          'name' => 'Libros',
        );
        $breadcrumbs[] = array(
          'url' => '#',
          'name' => 'Búsquedas',
        );
      }

      // Pages: Maps
      if ($postId === 18164 || $postId === 18165 || $postId === 18158) {
        $breadcrumbs[] = array(
          'url' => 'https://bibliotecaenigmas.com/books/',
          'name' => 'Libros',
        );
        $breadcrumbs[] = array(
          'url' => '#',
          'name' => 'Mapas',
        );
      }

      /**
       * Multimedia section ------------------------------------------------------------------------
       */

      // Genres of multimedia parent genre
      if ($parent === 1523) {
        $breadcrumbs[] = array(
          'url' => 'https://bibliotecaenigmas.com/genre/multimedia/',
          'name' => 'Multimedia',
        );
      }

      // Pages
      if ($postId === 22532 || $postId === 22604) {
        $breadcrumbs[] = array(
          'url' => 'https://bibliotecaenigmas.com/genre/multimedia/',
          'name' => 'Multimedia',
        );
      }


      // Pages: Searches
      if ($postId === 22508 || $postId === 22514) {
        $breadcrumbs[] = array(
          'url' => 'https://bibliotecaenigmas.com/books/',
          'name' => 'Multimedia',
        );
        $breadcrumbs[] = array(
          'url' => '#',
          'name' => 'Búsquedas',
        );
      }

      /**
       * Fortean blog section ------------------------------------------------------------------------
       */

      // Pages
      if ($postId === 18159) {
        $breadcrumbs[] = array(
          'url' => 'https://bibliotecaenigmas.com/category/blog-forteano/',
          'name' => 'Blog forteano',
        );
      }

      // Pages: Helps
      if ($postId === 18286 || $postId === 29177) {
        $breadcrumbs[] = array(
          'url' => 'https://bibliotecaenigmas.com/category/blog-forteano/',
          'name' => 'Blog forteano',
        );
        $breadcrumbs[] = array(
          'url' => '#',
          'name' => 'Ayuda',
        );
      }

      // Pages: Searches
      if ($postId === 18134 || $postId === 20864) {
        $breadcrumbs[] = array(
          'url' => 'https://bibliotecaenigmas.com/books/',
          'name' => 'Blog forteano',
        );
        $breadcrumbs[] = array(
          'url' => '#',
          'name' => 'Búsquedas',
        );
      }

      /**
       * Mexican fortean blog ----------------------------------------------------------------------
       */

      // Pages of multimedia section
      if ($categoryId === 1471) {
        $breadcrumbs[] = array(
          'url' => 'https://bibliotecaenigmas.com/category/blog-forteano/',
          'name' => 'Blog forteano',
        );
      }

      /**
       * Author blog section ------------------------------------------------------------------------
       */

      // Pages of author blog section
      if ($postId === 21455 || $postId === 18289) {
        $breadcrumbs[] = array(
          'url' => 'https://bibliotecaenigmas.com/category/blog-forteano/',
          'name' => 'Blog del autor',
        );
      }

      // Pages: Searches
      if ($postId === 20894 || $postId === 20891) {
        $breadcrumbs[] = array(
          'url' => 'https://bibliotecaenigmas.com/category/blog-forteano/',
          'name' => 'Blog del autor',
        );
        $breadcrumbs[] = array(
          'url' => '#',
          'name' => 'Búsquedas',
        );
      }

      /**
       * Author stories blog section ------------------------------------------------------------------------
       */

      // Pages of author stories blog section
      if ($postId === 22511 || $postId === 22517 || $postId === 26356 || $postId === 22540) {
        $breadcrumbs[] = array(
          'url' => 'https://bibliotecaenigmas.com/category/cuentos-del-autor/',
          'name' => 'Cuentos del autor',
        );
      }

      /**
       * Quotes blog section ------------------------------------------------------------------------
       */

      // Pages of quotes section
      if ($postId === 23102) {
        $breadcrumbs[] = array(
          'url' => 'https://bibliotecaenigmas.com/coleccion-de-frases/',
          'name' => 'Frases',
        );
      }

      /**
       * Statements section ------------------------------------------------------------------------
       */

      // Pages of quotes section
      if ($postId === 28770 || $postId === 28825 || $postId === 28829 || $postId === 28832 || $postId === 28834 || $postId === 29284 || $postId === 28974) {
        $breadcrumbs[] = array(
          'url' => 'https://bibliotecaenigmas.com/declaraciones-y-frases-sobre-el-fenomeno-ovni-uap/',
          'name' => 'Declaraciones',
        );
      }

      /**
       * Enciclopedia section ------------------------------------------------------------------------
       */

      // Pages of quotes section
      if ($postId === 29927) {
        $breadcrumbs[] = array(
          'url' => 'https://bibliotecaenigmas.com/enciclopedia/',
          'name' => 'Enciclopedia',
        );
      }


      // Taxonomy @be_changed
      if ($taxonomy) {

        global $wp;
        $current_url = home_url(add_query_arg(array(), $wp->request));

        $terms_ = get_the_terms($postId, 'genre');

        // Doc tag
        if ($taxonomy == 'doc_tag') {

          $breadcrumbs[] = array(
            'url' => 'https://bibliotecaenigmas.com/enciclopedia/',
            'name' => 'Enciclopedia',
          );

          $breadcrumbs[] = array(
            'url' => '#',
            'name' => 'Categoría',
          );

        }


        if ($taxonomy == 'writer') {
          $breadcrumbs[] = array(
            'url' => 'https://bibliotecaenigmas.com/busqueda-rapida-por-autores/',
            'name' => 'Autor',
          );
        }

        if ($taxonomy == 'editorial') {
          $breadcrumbs[] = array(
            'url' => 'https://bibliotecaenigmas.com/busqueda-rapida-por-editoriales/',
            'name' => 'Editorial',
          );
        }

        $queried_object = get_queried_object();
        $term_id = $queried_object->term_id;
        $term_name = get_term($term_id)->name;
        $breadcrumbs[] = array(
          'name' => $term_name,
        );

      }

      // Category
      if (is_category()) {

        $category = get_query_var('cat');
        $category = get_category($category);

        if ($category->parent !== 0) {

          $parent_categories = array_reverse(get_ancestors($category->cat_ID, 'category'));

          foreach ($parent_categories as $parent_category) {
            $breadcrumbs[] = array(
              'url' => get_category_link($parent_category),
              'name' => get_cat_name($parent_category),
            );
          }
        }

        $breadcrumbs[] = array(
          'name' => get_cat_name($category->cat_ID),
        );
      } // Day
      elseif (is_day()) {

        $breadcrumbs[] = array(
          'url' => get_year_link(get_the_time('Y')),
          'name' => get_the_time('Y'),
        );

        $breadcrumbs[] = array(
          'url' => get_month_link(get_the_time('Y'), get_the_time('m')),
          'name' => get_the_time('F'),
        );

        $breadcrumbs[] = array(
          'name' => get_the_time('d'),
        );
      } // Month
      elseif (is_month()) {

        $breadcrumbs[] = array(
          'url' => get_year_link(get_the_time('Y')),
          'name' => get_the_time('Y'),
        );

        $breadcrumbs[] = array(
          'name' => get_the_time('F'),
        );
      } // Year
      elseif (is_year()) {

        $breadcrumbs[] = array(
          'name' => get_the_time('Y'),
        );
      } // Tag
      elseif (is_tag()) {

        $breadcrumbs[] = array(
          'name' => get_the_archive_title(),
        );
      } // Author
      elseif (is_author()) {

        $author = get_queried_object();

        $breadcrumbs[] = array(
          'name' => $author->display_name,
        );
      } // Search
      elseif (is_search()) {

        $breadcrumbs[] = array(
          'name' => sprintf(__ti('Search Results for: %s'), get_search_query()),
        );
      } // 404
      elseif (is_404()) {

        $breadcrumbs[] = array(
          'name' => __ti('No Results'),
        );
      } // BuddyPress
      elseif (function_exists('bp_current_component') && bp_current_component()) {

        $breadcrumbs[] = array(
          'name' => get_the_title(),
        );
      } // Pages
      elseif (is_page()) {

        if ($post->post_parent) {

          $parent_id = $post->post_parent;
          $page_parents = array();

          while ($parent_id) {
            $get_page = get_page($parent_id);
            $parent_id = $get_page->post_parent;

            $page_parents[] = array(
              'url' => get_permalink($get_page->ID),
              'name' => get_the_title($get_page->ID),
            );
          }

          $page_parents = array_reverse($page_parents);

          foreach ($page_parents as $single_page) {

            $breadcrumbs[] = array(
              'url' => $single_page['url'],
              'name' => $single_page['name'],
            );
          }
        }

        $breadcrumbs[] = array(
          'name' => get_the_title(),
        );
      } // Attachment
      elseif (is_attachment()) {

        if (!empty($post->post_parent)) {
          $parent = get_post($post->post_parent);

          $breadcrumbs[] = array(
            'url' => get_permalink($parent),
            'name' => $parent->post_title,
          );
        }

        $breadcrumbs[] = array(
          'name' => get_the_title(),
        );
      } // Single Posts
      elseif (is_singular()) {


        // Single Post
        if (get_post_type() == 'post') {

          $category = get_the_category();

          if (!empty($category)) {

            $category = $category[0];

            if ($category->parent !== 0) {
              $parent_categories = array_reverse(get_ancestors($category->term_id, 'category'));

              foreach ($parent_categories as $parent_category) {
                $breadcrumbs[] = array(
                  'url' => get_category_link($parent_category),
                  'name' => get_cat_name($parent_category),
                );
              }
            }

            $breadcrumbs[] = array(
              'url' => get_category_link($category->term_id),
              'name' => get_cat_name($category->term_id),
            );
          }
        } // Custom Post Type @be_changed
        else {

          // Get the main Post type archive link
          if ($archive_link = get_post_type_archive_link(get_post_type())) {

            $post_type = get_post_type_object(get_post_type());
            //  echo '<pre>';
            //  print_r($post_type);

            // echo '</pre>';


            if ($post_type->labels->singular_name == 'Libro') {

              $postId = $post->ID; // No delete
              $terms_ = get_the_terms($postId, 'genre'); // No delete

//              echo '<pre>';
//              print_r($terms_);
//              echo '</pre>';
//              echo $terms_[0]->parent;


              // Single multimedia/book post
              if ($terms_[0]->parent === 1523) {
                $breadcrumbs[] = array(
                  'url' => 'https://bibliotecaenigmas.com/genre/multimedia/',
                  'name' => 'Multimedia',
                );
              } else {
                $breadcrumbs[] = array(
                  'url' => 'https://bibliotecaenigmas.com/books/',
                  'name' => 'Libros',
                );
              }


//            } else {
//              $breadcrumbs[] = array(
//                'url' => 'https://bibliotecaenigmas.com',
//                'name' => 'Categoría o género no asignado',
//              );
//            }

            } else {
              $breadcrumbs[] = array(
                'url' => $archive_link,
                'name' => $post_type->labels->singular_name,
              );
            }
          }

          // Get custom Post Types taxonomies
          $taxonomies = get_object_taxonomies($post, 'objects');

          if (!empty($taxonomies) && is_array($taxonomies)) {
            foreach ($taxonomies as $taxonomy) {
              if ($taxonomy->hierarchical) {
                $taxonomy_name = $taxonomy->name;
                break;
              }
            }
          }

          if (!empty($taxonomy_name)) {
            $custom_terms = get_the_terms($post, $taxonomy_name);

            if (!empty($custom_terms) && !is_wp_error($custom_terms)) {
              foreach ($custom_terms as $term) {
                $breadcrumbs[] = array(
                  'url' => get_term_link($term),
                  'name' => $term->name,
                );
                break;
              }
            }
          }
        }

        # Get full title
        $fullTitle = get_the_title();

        if (str_contains($fullTitle, '|')) {
          $titleBook = getTitle($fullTitle);
          $subtitleBook = getSubtitle($fullTitle);
          $titleBook_ = substr($titleBook, 0, -1);
          $fullTitle = $titleBook_ . ',' . $subtitleBook;
          $breadcrumbs[] = array(
            'name' => $fullTitle,
          );
        } else {
          $breadcrumbs[] = array(
            'name' => get_the_title(),
          );
        }
      }

      // --
      if (get_query_var('paged')) {

        if (is_category() || is_day() || is_month() || is_year() || is_search() || is_tag() || is_author()) {
          $paged_text = ' (' . __ti('page') . ' ' . get_query_var('paged') . ')';

          end($breadcrumbs);
          $key = key($breadcrumbs);

          if (!empty($breadcrumbs[$key]['name'])) {
            $breadcrumbs[$key]['name'] .= $paged_text;
          }
        }
      }

      // Print the BreadCrumb
      if (!empty($breadcrumbs)) {

        $counter = 0;
        $item_list_elements = array();
        $breadcrumbs_schema = array(
          '@context' => 'http://schema.org',
          '@type' => 'BreadcrumbList',
          '@id' => '#Breadcrumb',
        );

        echo '<nav id="crumbs">';

        foreach ($breadcrumbs as $item) {

          $counter++;

          if (!empty($item['url'])) {
            $icon = !empty($item['icon']) ? $item['icon'] . ' ' : '';
            echo '<a href="' . esc_url($item['url']) . '">' . $icon . $item['name'] . '</a>' . $delimiter;
          } else {
            echo($before . $item['name'] . $after);

            global $wp;
            $item['url'] = esc_url(home_url(add_query_arg(array(), $wp->request)));
          }

          $item_list_elements[] = array(
            '@type' => 'ListItem',
            'position' => $counter,
            'item' => array(
              'name' => str_replace('<span class="fa fa-home" aria-hidden="true"></span> ', '', $item['name']),
              '@id' => $item['url'],
            )
          );
        }

        echo '</nav>';

        if (tie_get_option('structure_data')) {

          // To remove the latest current element
          $latest_element = array_pop($item_list_elements);

          if (!empty($item_list_elements) && is_array($item_list_elements)) {

            $breadcrumbs_schema['itemListElement'] = $item_list_elements;
            echo '<script type="application/ld+json">' . wp_json_encode($breadcrumbs_schema) . '</script>';
          }
        }
      }
    }

    wp_reset_postdata();
  }
}

// WooCommerce Breadcrumb Args
add_filter('woocommerce_breadcrumb_defaults', 'tie_wc_breadcrumbs_args');
function tie_wc_breadcrumbs_args()
{
  return array(
    'delimiter' => '<span class="delimiter">' . (tie_get_option('breadcrumbs_delimiter') ? wp_kses_post(tie_get_option('breadcrumbs_delimiter')) : '&raquo;') . '</span>',
    'wrap_before' => '<nav id="crumbs" class="woocommerce-breadcrumb" itemprop="breadcrumb">',
    'wrap_after' => '</nav>',
    'home' => ' ' . __ti('Home'),
    'before' => '',
    'after' => '',
  );
}
