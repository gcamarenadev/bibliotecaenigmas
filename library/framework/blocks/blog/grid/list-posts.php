<?php
/**
 * Template Name:      Biblioteca Enigmas
 * Theme URI:          https://github.com/gcamarenaprog/bibliotecaenigmas
 * Description Theme:  Sahifa theme personalized for bibliotecaenigmas.com website!
 * Author:             Guillermo Camarena
 * Author URL:         http://gcamarenaprog.com
 * Path:               /library/framework/blocks/blog/grid/
 * File name:          list-posts.php
 * Description:        This file displays the table with the list of posts on the grid blog.
 * Date:               12-10-2026 :)
 */

echo do_shortcode('
    [wp-datatable id="table" fat="LEVEL"]
    paging: true,
    responsive: true,
    search: true,
    lengthMenu: [ [3, 5, 10, 25, 50, 100, -1], [3, 5, 10, 25, 50, 100, "Todos"] ],
      layout: {
        "top": {
          "buttons": ["colvis"]
        },
        "topStart":   "pageLength",
        "topEnd":     "search"
      },
    columnDefs: [{ "orderable": false, "targets": [0, 3] }],
    language: {
      "search": "Buscar",
      "lengthMenu": "Mostrar _MENU_ publicaciones",
      "info":           "Mostrando _START_ a _END_ de _TOTAL_ publicaciones",
      "infoEmpty":      "Mostrando 0 a 0 de 0 publicaciones",
      "paginate": {
        "first":      "Primera",
        "last":       "Última",
        "next":       "»",
        "previous":   "«"
      },
         "buttons": {
        "colvis":   "Ver columnas"
      },
    },
    [/wp-datatable]');

$index = 0;
?>

  <section>
    <div class="tb-main-block">

      <!-- Folder box -->
      <div class="tb-folder">
        <span></span>
      </div>

      <div class="tb-content">

        <!-- Title -->
        <h1 class="tb-h1-right">
          <span class="tb-span-title">BÚSQUEDA RÁPIDA</span>
        </h1>

        <hr>

        <p> Esta herramienta permite la búsqueda en los datos de todas las publicaciones de la sección. Puede buscar
          términos en el <strong>título, categoría, fecha y número de visitas.</strong></p>

        <p>La búsqueda distingue entre <strong>"mayúsculas y minúsculas"</strong>, es decir, toma en cuenta los acentos,
          mayúsculas, etc.; además, puede ordenar las columnas de manera <strong>ascendente</strong> y
          <strong>descendente</strong>.</p>

        <hr/>
        <p style="text-align: center;"><strong>Algunas columnas pueden estar ocultas; para mostrarlas, haga clic en el
            botón "Ver columnas".</strong></p>

        <hr/>

        <!-- Table -->
        <section>
          <table id="table" class="display compact" style="width:100%">

            <thead>
            <tr>
              <th>#</th>
              <th>TÍTULO</th>
              <th>FECHA</th>
              <th>VISITAS</th>
            </tr>
            </thead>

            <tbody>

            <?php while ($wp_query->have_posts()): $wp_query->the_post(); ?>

              <?php
              $numberOfLikes = get_post_meta($post->ID, 'tie_likes');
              $numberOfLikes_ = $numberOfLikes[0] ?? 0;

              $count_key = 'tie_views';
              $count = get_post_meta($post->ID, $count_key, true);
              $count = @number_format($count);
              if (empty($count)) {
                delete_post_meta($post->ID, $count_key);
                add_post_meta($post->ID, $count_key, 0);
                $count = 0;
              }
              ?>

              <?php $index++; ?>

              <tr>
                <!-- # -->
                <td><?php echo " $index. "; ?></td>

                <!-- Title -->
                <td><a href="<?php the_permalink(); ?>" rel="bookmark"> <?php the_title(); ?></a></td>

                <!-- Date -->
                <td><?php the_time(get_option('date_format')); ?></td>

                <!-- Views -->
                <td>
                  <?php echo '<span class="post-views"><i class="fa fa-eye"> </i> ' . $count . '</span> '; ?>
                </td>

              </tr>

            <?php endwhile; ?>

            </tbody>

            <tfoot>
            <tr>
              <th>#</th>
              <th>TÍTULO</th>
              <th>FECHA</th>
              <th>VISITAS</th>
            </tr>
            </tfoot>

          </table>
        </section>

        <hr>
      </div>
    </div>
  </section>

<?php wp_reset_query(); ?>