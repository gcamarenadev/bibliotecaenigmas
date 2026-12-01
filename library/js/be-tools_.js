(function () {

    tinymce.PluginManager.add('be_mce_button', function (editor, url) {
        editor.addButton('be_mce_button', {
            icon: ' be-icon ',
            tooltip: 'BE Shortcodes',
            type: 'menubutton',
            minWidth: 200,
            toolbar_location: 'bottom',
            menu: [
                {
                    text: 'Encabezados',
                    icon: ' be-ico_headings',
                    menu: [
                        {
                            text: 'Encabezado',
                            icon: ' be-ico_headings_h',
                            onclick: function () {
                                let changeSettings = false;
                                let htmlCode = '';
                                editor.windowManager.open({
                                    title: 'Encabezado personalizado',
                                    body: [
                                        {
                                            type: 'label',
                                            html: ' <span style="top: 44px; position: fixed;">' +
                                                '       <label  for="textHeading">Texto</label>' +
                                                '           <input  id="textHeading" name="textHeading" value="LOREM" ' +
                                                '                   placeholder="Introduce el texto" ' +
                                                '                   class="mce-textbox mce-abs-layout-item mce-last" ' +
                                                '                   title="Escribe un texto para el título" ' +
                                                '                   style="left: 83px; top: 0; width:291px; height: 28px;">' +
                                                '   </span>'
                                        },
                                        {
                                            type: 'label',
                                            html: '<span style="line-height: 49px; left: 15px;top: 42px; ' +
                                                '                height: 49px; position: sticky;">' +
                                                '       <label for="headingSize">Encabezado</label>' +
                                                '           <select id="headingSize" ' +
                                                '                   title="Selecciona un tamaño" ' +
                                                '                   name="headingSize" ' +
                                                '                   style=" border: 1px solid #dcdcde;\n' +
                                                '                           border-radius: 0;\n' +
                                                '                           box-shadow: inset 0 1px 2px rgba(0, 0, 0, .07);\n' +
                                                '                           padding: 0 123px 0 4px;\n' +
                                                '                           margin-left: 5px;\n' +
                                                '                           min-height: 30px;\n' +
                                                '                           line-height: 1.714286;\n' +
                                                '                           margin-bottom: 17px;\n' +
                                                '                           width: 172px;\n' +
                                                '                           -webkit-appearance: none;\n' +
                                                '                           background: #fff url(data:image/svg+xml;charset=US-ASCII,%3Csvg%20width%3D%2220%22%20height%3D%2220%22%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%3E%3Cpath%20d%3D%22M5%206l5%205%205-5%202%201-7%207-7-7%202-1z%22%20fill%3D%22%23555%22%2F%3E%3C%2Fsvg%3E) no-repeat right 5px top 55%;\n' +
                                                '                           background-size: 16px 16px;\n' +
                                                '                           cursor: pointer;\n' +
                                                '                           vertical-align: middle;">' +
                                                '               <option value="h1">h1</option>' +
                                                '               <option selected value="h2">h2</option>' +
                                                '               <option value="h3">h3</option>' +
                                                '               <option value="h4">h4</option>' +
                                                '               <option value="h5">h5</option>' +
                                                '               <option value="h6">h6</option>' +
                                                '           </select>' +
                                                '   </span>',
                                        },
                                        {
                                            type: 'label',
                                            html: ' <h2 id="demoHeading"' +
                                                '       style=" font-family: &quot;Special Elite&quot;, system-ui, Arial, Verdana, sans-serif !important;\n' +
                                                '               letter-spacing: 1px;\n' +
                                                '               text-transform: uppercase;\n' +
                                                '               margin-top: 0 !important;\n' +
                                                '               margin-bottom: 0 !important;\n' +
                                                '               padding: 5px 3px 1px 3px;\n' +
                                                '               font-weight: normal !important;\n' +
                                                '               text-shadow: 0 0 black;\n' +
                                                '               text-align: center;\n' +
                                                '               color: white;">' +
                                                '       <span   id="demoTextHeading" ' +
                                                '               title="Así se verá el texto"' +
                                                '               style=" background-color: black;\n' +
                                                '                       padding-top: 5px;\n' +
                                                '                       padding-left: 5px;\n' +
                                                '                       padding-right: 5px;\n' +
                                                '                       font-size: 1.6em;">' +
                                                '           LOREM' +
                                                '       </span>' +
                                                '   </h2>',
                                        },
                                    ],
                                    oninput: function (editor) {

                                        let textHeading = document.getElementById('textHeading');
                                        let headingSize = document.getElementById('headingSize');
                                        let demoTextHeading = document.getElementById('demoTextHeading');

                                        if (headingSize.value === 'h1') {
                                            demoTextHeading.style.fontSize = "2em";
                                        }
                                        if (headingSize.value === 'h2') {
                                            demoTextHeading.style.fontSize = "1.6em";
                                        }
                                        if (headingSize.value === 'h3') {
                                            demoTextHeading.style.fontSize = "1.5em";
                                        }
                                        if (headingSize.value === 'h4') {
                                            demoTextHeading.style.fontSize = "1.4em";
                                        }
                                        if (headingSize.value === 'h5') {
                                            demoTextHeading.style.fontSize = "1.3em";
                                        }
                                        if (headingSize.value === 'h6') {
                                            demoTextHeading.style.fontSize = "1.2em";
                                        }

                                        if (textHeading.value === '') {
                                            demoTextHeading.textContent = "LOREM";
                                        } else {
                                            demoTextHeading.textContent = textHeading.value;
                                        }

                                        htmlCode = '<' + headingSize.value + ' style="text-align: center; text-transform: uppercase;">' +
                                            '           <span style="background-color: black; padding-top: 8px;' +
                                            '                        padding-left: 5px;' +
                                            '                        padding-right: 5px; ' +
                                            '                        color: white;' +
                                            '                        font-weight: normal;">'
                                            + textHeading.value +
                                            '       </' + headingSize.value + '>';

                                    },
                                    onsubmit: function (e) {
                                        editor.insertContent(htmlCode);
                                    },
                                });
                            }
                        },
                        {
                            text: 'Encabezado h1',
                            icon: ' be-ico_headings_h1',
                            onclick: function () {
                                editor.insertContent('<h1 style="text-align: center;">' +
                                    '                       <span style="background-color: black;\n' +
                                    '                                padding-top: 8px;\n' +
                                    '                                padding-left: 5px;\n' +
                                    '                                padding-right: 5px;\n' +
                                    '                                color: white;\n' +
                                    '                                font-weight: normal;">' +
                                    '                                TÍTULO H1' +
                                    '                       </span>' +
                                    '                   </h1>');
                            }
                        },
                        {
                            text: 'Encabezado h2',
                            icon: ' be-ico_headings_h2',
                            onclick: function () {
                                editor.insertContent('<h2 style="text-align: center;">' +
                                    '                   <span style="background-color: black;\n' +
                                    '                                padding-top: 5px;\n' +
                                    '                                padding-left: 5px;\n' +
                                    '                                padding-right: 5px;\n' +
                                    '                                color: white;\n' +
                                    '                                font-weight: normal;">' +
                                    '                       TÍTULO H2' +
                                    '                   </span>' +
                                    '                 </h2>');
                            }
                        },
                        {
                            text: 'Encabezado h3',
                            icon: ' be-ico_headings_h3',
                            onclick: function () {
                                editor.insertContent('<h3 style="text-align: center;">' +
                                    '                   <span style="background-color: black;\n' +
                                    '                                padding-top: 5px;\n' +
                                    '                                padding-left: 5px;\n' +
                                    '                                padding-right: 5px;\n' +
                                    '                                color: white;\n' +
                                    '                                font-weight: normal;">' +
                                    '                       TÍTULO H3' +
                                    '                   </span>' +
                                    '                 </h3>');
                            }
                        },
                        {
                            text: 'Encabezado h4',
                            icon: ' be-ico_headings_h4',
                            onclick: function () {
                                editor.insertContent('<h4 style="text-align: center;">' +
                                    '                   <span style="background-color: black;\n' +
                                    '                                padding-top: 5px;\n' +
                                    '                                padding-left: 5px;\n' +
                                    '                                padding-right: 5px;\n' +
                                    '                                color: white;\n' +
                                    '                                font-weight: normal;">' +
                                    '                       TÍTULO H4' +
                                    '                   </span>' +
                                    '                 </h4>');
                            }
                        },
                        {
                            text: 'Encabezado h5',
                            icon: ' be-ico_headings_h5',
                            onclick: function () {
                                editor.insertContent('<h5 style="text-align: center;">' +
                                    '                   <span style="background-color: black;\n' +
                                    '                                padding-top: 5px;\n' +
                                    '                                padding-left: 5px;\n' +
                                    '                                padding-right: 5px;\n' +
                                    '                                color: white;\n' +
                                    '                                font-weight: normal;">' +
                                    '                       TÍTULO H5' +
                                    '                   </span>' +
                                    '                 </h5>');
                            }
                        },
                        {
                            text: 'Encabezado h6',
                            icon: ' be-ico_headings_h6',
                            onclick: function () {
                                editor.insertContent('<h6 style="text-align: center;">' +
                                    '                   <span style="background-color: black;\n' +
                                    '                                padding-top: 5px;\n' +
                                    '                                padding-left: 5px;\n' +
                                    '                                padding-right: 5px;\n' +
                                    '                                color: white;\n' +
                                    '                                font-weight: normal;">' +
                                    '                       TÍTULO H6' +
                                    '                   </span>' +
                                    '                 </h6>');
                            }
                        },
                    ]
                },
                {
                    text: 'Imágenes',
                    icon: ' be-ico_img',
                    menu:
                        [
                            {
                                text: 'Centrada',
                                icon: ' be-ico_img',
                                onclick: function () {
                                    editor.windowManager.open({
                                        title: 'Una imágen centrada',
                                        body: [
                                            {
                                                type: 'checkbox',
                                                name: 'checkboxOnlyImage',
                                                id: 'checkboxOnlyImage',
                                                label: 'Solo imágen',
                                                checked: false,
                                            },
                                            {
                                                type: 'textbox',
                                                name: 'textBoxText',
                                                id: 'textBoxText',
                                                label: 'Texto',
                                                value: 'Texto',
                                                placeholder: 'Texto',
                                                disabled: false,
                                            },
                                            {
                                                type: 'textbox',
                                                name: 'textBoxWidth',
                                                id: 'textBoxWidth',
                                                label: 'Ancho en px',
                                                value: '300',
                                                placeholder: '300'
                                            },
                                            {
                                                type: 'textbox',
                                                name: 'textBoxURL',
                                                id: 'textBoxURL',
                                                label: 'URL de la imágen',
                                                placeholder: 'https://bibliotecaenigmas.com/wp-content/themes/sahifa/library/images/images/no-image.jpg',
                                                minWidth: 300,
                                                value: 'https://bibliotecaenigmas.com/wp-content/themes/sahifa/library/images/images/no-image.jpg'
                                            },
                                            {
                                                type: 'button',
                                                name: 'button',
                                                text: 'Seleccionar imágen',
                                                id: 'myButton',
                                                value: null,

                                                onclick: function () {
                                                    let mediaUploader;
                                                    if (mediaUploader) {
                                                        mediaUploader.open();
                                                        return;
                                                    }
                                                    mediaUploader = wp.media.frames.fle_frame = wp.media({
                                                        title: 'Añadir imágen centrada',
                                                        button: {
                                                            text: 'Añadir'
                                                        },
                                                        multiple: false
                                                    })
                                                    mediaUploader.on('select', function () {
                                                        attachment = mediaUploader.state().get('selection').first().toJSON();
                                                        let textBoxURL = document.querySelector('#textBoxURL');
                                                        textBoxURL.value = attachment['url'];
                                                    });
                                                    mediaUploader.open();
                                                }
                                            },
                                        ],
                                        onchange: function (e) {
                                            let checkboxOnlyImage = document.getElementById('checkboxOnlyImage');
                                            let textBoxText = document.getElementById('textBoxText');
                                            setTimeout(() => {
                                                const isChecked = checkboxOnlyImage.getAttribute('aria-checked');
                                                textBoxText.disabled = isChecked === 'true';
                                            }, 0);

                                        },
                                        onsubmit: function (e) {

                                            let checkboxOnlyImage = document.getElementById('checkboxOnlyImage');
                                            setTimeout(() => {
                                                const isChecked = checkboxOnlyImage.getAttribute('aria-checked');
                                                if (isChecked === 'true') {
                                                    editor.insertContent('' +
                                                        '<div class="row_ mt20 mb20">' +
                                                        '   <div class="col_-xxl-12 col_-xl-12 col_-md-12 col_-sm-12 col_xs-12 text-center">' +
                                                        '       <figure class="wp-caption-only aligncenter" style="width: ' + e.data.textBoxWidth + 'px;">' +
                                                        '           <a href="' + e.data.textBoxURL + '">' +
                                                        '               <img class="wp-image size-full" title="' + e.data.textBoxText + '" alt="' + e.data.textBoxText + '" src="' + e.data.textBoxURL + '" alt="' + e.data.textBoxText + '" />' +
                                                        '           </a>' +
                                                        '       </figure>' +
                                                        '   </div>' +
                                                        '</div>' +
                                                        '<br>');
                                                } else {
                                                    editor.insertContent('' +
                                                        '<div class="row_ mt20 mb20">' +
                                                        '   <div class="col_-xxl-12 col_-xl-12 col_-md-12 col_-sm-12 col_xs-12 text-center">' +
                                                        '       <figure class="wp-caption aligncenter" style="width: ' + e.data.textBoxWidth + 'px;">' +
                                                        '       <a href="' + e.data.textBoxURL + '">' +
                                                        '           <img class="wp-image size-full" title="' + e.data.textBoxText + '" alt="' + e.data.textBoxText + '" src="' + e.data.textBoxURL + '" alt="' + e.data.textBoxText + '" />' +
                                                        '       </a>' +
                                                        '       <div class="wp-caption-text">' + e.data.textBoxText + '</div>' +
                                                        '       </figure>' +
                                                        '   </div>' +
                                                        '</div>' +
                                                        '<br>');
                                                }
                                            }, 0);
                                        },

                                    });
                                }
                            },
                            {
                                text: 'A la izquierda',
                                icon: ' be-ico_img_left',
                                onclick: function () {
                                    editor.windowManager.open({
                                        title: 'Una imágen a la izquierda',
                                        body: [
                                            {
                                                type: 'textbox',
                                                name: 'textBoxText',
                                                id: 'textBoxText',
                                                label: 'Texto',
                                                value: 'Texto',
                                                placeholder: 'Texto'
                                            },
                                            {
                                                type: 'textbox',
                                                name: 'textBoxWidth',
                                                id: 'textBoxWidth',
                                                label: 'Ancho en px',
                                                value: '300',
                                                placeholder: '300'
                                            },
                                            {
                                                type: 'textbox',
                                                name: 'textBoxURL',
                                                id: 'textBoxURL',
                                                label: 'URL de la imágen',
                                                placeholder: 'https://bibliotecaenigmas.com/wp-content/themes/sahifa/library/images/images/no-image.jpg',
                                                minWidth: 300,
                                                value: 'https://bibliotecaenigmas.com/wp-content/themes/sahifa/library/images/images/no-image.jpg'
                                            },
                                            {
                                                type: 'button',
                                                name: 'button',
                                                text: 'Seleccionar imágen',
                                                id: 'myButton',
                                                value: null,

                                                onclick: function () {
                                                    let mediaUploader;
                                                    if (mediaUploader) {
                                                        mediaUploader.open();
                                                        return;
                                                    }
                                                    mediaUploader = wp.media.frames.fle_frame = wp.media({
                                                        title: 'Añadir imágen a la izquierda',
                                                        button: {
                                                            text: 'Añadir'
                                                        },
                                                        multiple: false
                                                    })
                                                    mediaUploader.on('select', function () {
                                                        attachment = mediaUploader.state().get('selection').first().toJSON();
                                                        let textBoxURL = document.querySelector('#textBoxURL');
                                                        textBoxURL.value = attachment['url'];
                                                    });
                                                    mediaUploader.open();
                                                }
                                            },
                                        ],
                                        onsubmit: function (e) {
                                            editor.insertContent('' +
                                                '<div class="row_ mt20 mb20">' +
                                                '   <div class="col_-xxl-12 col_-xl-12 col_-md-12 col_-sm-12 col_xs-12 text-center">' +
                                                '       <figure class="wp-caption aligncenter" style="transform: rotate(-5deg) !important; width: ' + e.data.textBoxWidth + 'px;">' +
                                                '           <a href="' + e.data.textBoxURL + '">' +
                                                '               <img class="wp-image size-full" title="' + e.data.textBoxText + '" alt="' + e.data.textBoxText + '" src="' + e.data.textBoxURL + '" alt="' + e.data.textBoxText + '" />' +
                                                '           </a>' +
                                                '       <div class="wp-caption-text">' + e.data.textBoxText + '</div>' +
                                                '       </figure>' +
                                                '   </div>' +
                                                '</div>');
                                        },

                                    });
                                }
                            },
                            {
                                text: 'A la derecha',
                                icon: ' be-ico_img_right',
                                onclick: function () {
                                    editor.windowManager.open({
                                        title: 'Una imágen a la derecha',
                                        body: [

                                            {
                                                type: 'textbox',
                                                name: 'textBoxText',
                                                id: 'textBoxText',
                                                label: 'Texto',
                                                value: 'Texto',
                                                placeholder: 'Texto'
                                            },
                                            {
                                                type: 'textbox',
                                                name: 'textBoxWidth',
                                                id: 'textBoxWidth',
                                                label: 'Ancho en px',
                                                value: '300',
                                                placeholder: '300'
                                            },
                                            {
                                                type: 'textbox',
                                                name: 'textBoxURL',
                                                id: 'textBoxURL',
                                                label: 'URL de la imágen',
                                                placeholder: 'https://bibliotecaenigmas.com/wp-content/themes/sahifa/library/images/images/no-image.jpg',
                                                minWidth: 300,
                                                value: 'https://bibliotecaenigmas.com/wp-content/themes/sahifa/library/images/images/no-image.jpg'
                                            },
                                            {
                                                type: 'button',
                                                name: 'button',
                                                text: 'Seleccionar imágen',
                                                id: 'myButton',
                                                value: null,

                                                onclick: function () {
                                                    let mediaUploader;
                                                    if (mediaUploader) {
                                                        mediaUploader.open();
                                                        return;
                                                    }
                                                    mediaUploader = wp.media.frames.fle_frame = wp.media({
                                                        title: 'Añadir imágen a la derecha',
                                                        button: {
                                                            text: 'Añadir'
                                                        },
                                                        multiple: false
                                                    })
                                                    mediaUploader.on('select', function () {
                                                        attachment = mediaUploader.state().get('selection').first().toJSON();
                                                        let textBoxURL = document.querySelector('#textBoxURL');
                                                        textBoxURL.value = attachment['url'];
                                                    });
                                                    mediaUploader.open();
                                                }
                                            },
                                        ],
                                        onsubmit: function (e) {
                                            editor.insertContent('' +
                                                '<div class="row_ mt20 mb20">' +
                                                '   <div class="col_-xxl-12 col_-xl-12 col_-md-12 col_-sm-12 col_xs-12 text-center">' +
                                                '       <figure class="wp-caption aligncenter" style="transform: rotate(5deg) !important; width: ' + e.data.textBoxWidth + 'px;">' +
                                                '           <a href="' + e.data.textBoxURL + '">' +
                                                '               <img class="wp-image size-full" title="' + e.data.textBoxText + '" alt="' + e.data.textBoxText + '" src="' + e.data.textBoxURL + '" alt="' + e.data.textBoxText + '" />' +
                                                '           </a>' +
                                                '       <div class="wp-caption-text">' + e.data.textBoxText + '</div>' +
                                                '       </figure>' +
                                                '   </div>' +
                                                '</div>');
                                        },
                                    });
                                }
                            },
                            {
                                text: 'Insertar 2',
                                icon: ' be-ico_img_2',
                                onclick: function () {
                                    editor.windowManager.open({
                                        title: 'Insertar 2 imágenes',
                                        body: [
                                            {
                                                type: 'label',
                                                html: '' +
                                                    '<p>Alineación:</p>\n' +
                                                    '<div style="margin-left: 1px; margin-bottom: 1px;">\n' +
                                                    '   <input style="margin-left: 5px;" type="radio" id="izq-der" name="align" value="izq-der" checked />\n' +
                                                    '   <label for="izq-der">' +
                                                    '       <i class="mce-ico mce-i- be-ico_img_left" style="width: 20px;height: 21px;"></i>' +
                                                    '       <i class="mce-ico mce-i- be-ico_img_right" style="width: 20px;height: 21px;"></i>' +
                                                    '   </label>' +
                                                    '  </div>\n' +
                                                    '<div style="margin-left: 1px; margin-bottom: 1px;">\n' +
                                                    '   <input style="margin-left: 5px;" type="radio" id="der-izq" name="align" value="der-izq" />\n' +
                                                    '   <label for="der-izq">' +
                                                    '       <i class="mce-ico mce-i- be-ico_img_right" style="width: 20px;height: 21px;"></i>' +
                                                    '       <i class="mce-ico mce-i- be-ico_img_left" style="width: 20px;height: 21px;"></i>' +
                                                    '   </label>\n' +
                                                    '</div>' +
                                                    '<div style="margin-left: 1px; margin-bottom: 1px;">\n' +
                                                    '   <input style="margin-left: 5px;" type="radio" id="center" name="align" value="center" />\n' +
                                                    '   <label for="center">' +
                                                    '       <i class="mce-ico mce-i- be-ico_img" style="width: 20px;height: 21px;"></i>' +
                                                    '       <i class="mce-ico mce-i- be-ico_img" style="width: 20px;height: 21px;"></i>' +
                                                    '   </label>\n' +
                                                    '</div>'
                                            },
                                            {
                                                type: 'label',
                                                html: ' <hr style="border: 0;border-top: 1px solid #dcdcde;border-bottom: 1px solid #f6f7f7;">' +
                                                    '   <p>Imágen 1</p>'
                                            },
                                            {
                                                type: 'textbox',
                                                name: 'textBoxTextImg1',
                                                id: 'textBoxTextImg1',
                                                label: 'Texto',
                                                value: 'Texto',
                                                placeholder: 'Texto'
                                            },
                                            {
                                                type: 'textbox',
                                                name: 'textBoxURLImg1',
                                                id: 'textBoxURLImg1',
                                                label: 'URL',
                                                placeholder: 'https://bibliotecaenigmas.com/wp-content/themes/sahifa/library/images/images/no-image.jpg',
                                                minWidth: 300,
                                                value: 'https://bibliotecaenigmas.com/wp-content/themes/sahifa/library/images/images/no-image.jpg'
                                            },
                                            {
                                                type: 'button',
                                                name: 'buttonImg1',
                                                id: 'buttonImg1',
                                                text: 'Seleccionar imágen',
                                                value: null,

                                                onclick: function () {
                                                    let mediaUploader;
                                                    if (mediaUploader) {
                                                        mediaUploader.open();
                                                        return;
                                                    }
                                                    mediaUploader = wp.media.frames.fle_frame = wp.media({
                                                        title: 'Añadir imágen a la derecha',
                                                        button: {
                                                            text: 'Añadir'
                                                        },
                                                        multiple: false
                                                    })
                                                    mediaUploader.on('select', function () {
                                                        attachment = mediaUploader.state().get('selection').first().toJSON();
                                                        let textBoxURLImg1 = document.querySelector('#textBoxURLImg1');
                                                        textBoxURLImg1.value = attachment['url'];
                                                    });
                                                    mediaUploader.open();
                                                }
                                            },
                                            {
                                                type: 'label',
                                                html: ' <hr style="border: 0;border-top: 1px solid #dcdcde;border-bottom: 1px solid #f6f7f7;">' +
                                                    '   <p>Imágen 2</p>'
                                            },
                                            {
                                                type: 'textbox',
                                                name: 'textBoxTextImg2',
                                                id: 'textBoxTextImg2',
                                                label: 'Texto',
                                                value: 'Texto',
                                                placeholder: 'Texto'
                                            },
                                            {
                                                type: 'textbox',
                                                name: 'textBoxURLImg2',
                                                id: 'textBoxURLImg2',
                                                label: 'URL',
                                                placeholder: 'https://bibliotecaenigmas.com/wp-content/themes/sahifa/library/images/images/no-image.jpg',
                                                minWidth: 300,
                                                value: 'https://bibliotecaenigmas.com/wp-content/themes/sahifa/library/images/images/no-image.jpg'
                                            },
                                            {
                                                type: 'button',
                                                name: 'buttonImg2',
                                                id: 'buttonImg2',
                                                text: 'Seleccionar imágen',
                                                value: null,

                                                onclick: function () {
                                                    let mediaUploader;
                                                    if (mediaUploader) {
                                                        mediaUploader.open();
                                                        return;
                                                    }
                                                    mediaUploader = wp.media.frames.fle_frame = wp.media({
                                                        title: 'Añadir imágen a la derecha',
                                                        button: {
                                                            text: 'Añadir'
                                                        },
                                                        multiple: false
                                                    })
                                                    mediaUploader.on('select', function () {
                                                        attachment = mediaUploader.state().get('selection').first().toJSON();
                                                        let textBoxURLImg2 = document.querySelector('#textBoxURLImg2');
                                                        textBoxURLImg2.value = attachment['url'];
                                                    });
                                                    mediaUploader.open();
                                                }
                                            },
                                        ],
                                        onsubmit: function (e) {
                                            let value = document.querySelector('input[name="align"]:checked').value;
                                            let html1, html2;

                                            if (value === 'izq-der') {
                                                html1 = 'style="transform: rotate(-5deg) !important; width: 300px;';
                                                html2 = 'style="transform: rotate(5deg) !important; width: 300px;';
                                            } else if (value === 'der-izq') {
                                                html1 = 'style="transform: rotate(5deg) !important; width: 300px;';
                                                html2 = 'style="transform: rotate(-5deg) !important; width: 300px;';
                                            } else {
                                                html1 = 'style="transform: rotate(0deg) !important; width: 300px;';
                                                html2 = 'style="transform: rotate(0deg) !important; width: 300px;';
                                            }
                                            editor.insertContent('' +
                                                '<div class="row_ mt20 mb20">\n\n' +
                                                '   <div class="col_-xxl-6 col_-xl-6 col_-md-6 col_-sm-6 col_xs-12 text-center">\n' +
                                                '       <figure class="wp-caption aligncenter" ' + html1 + '">\n' +
                                                '           <a href="' + e.data.textBoxURLImg1 + '">\n' +
                                                '               <img class="wp-image size-full" title="' + e.data.textBoxTextImg1 + '" src="' + e.data.textBoxURLImg1 + '" alt="' + e.data.textBoxTextImg1 + '" />\n' +
                                                '           </a>\n' +
                                                '           <div class="wp-caption-text">' + e.data.textBoxTextImg1 + '</div>\n' +
                                                '       </figure>\n' +
                                                '   </div>\n' +
                                                '   <div class="col_-xxl-6 col_-xl-6 col_-md-6 col_-sm-6 col_xs-12 text-center">\n' +
                                                '       <figure class="wp-caption aligncenter" ' + html2 + '">\n' +
                                                '           <a href="' + e.data.textBoxURLImg2 + '">\n' +
                                                '               <img class="wp-image size-full" title="' + e.data.textBoxTextImg2 + '" src="' + e.data.textBoxURLImg2 + '" alt="' + e.data.textBoxTextImg2 + '" />\n' +
                                                '           </a>\n' +
                                                '           <div class="wp-caption-text">' + e.data.textBoxTextImg2 + '</div>\n' +
                                                '       </figure>\n' +
                                                '   </div>\n' +
                                                '</div>\n\n' +
                                                '<br>');
                                        },
                                    });
                                }
                            },
                            {
                                text: 'Insertar 3',
                                icon: ' be-ico_img_3',
                                onclick: function () {
                                    editor.windowManager.open({
                                        title: 'Insertar 3 imágenes',
                                        body: [
                                            {
                                                type: 'label',
                                                html: '' +
                                                    '<p>Alineación:</p>\n' +
                                                    '<div style="margin-left: 1px; margin-bottom: 1px;">\n' +
                                                    '   <input style="margin-left: 5px;" type="radio" id="der-izq-der" name="align" value="der-izq-der" checked />\n' +
                                                    '   <label for="der-izq-der">' +
                                                    '       <i class="mce-ico mce-i- be-ico_img_right" style="width: 20px;height: 21px;"></i>' +
                                                    '       <i class="mce-ico mce-i- be-ico_img_left" style="width: 20px;height: 21px;"></i>' +
                                                    '       <i class="mce-ico mce-i- be-ico_img_right" style="width: 20px;height: 21px;"></i>' +
                                                    '   </label>' +
                                                    '  </div>\n' +
                                                    '<div style="margin-left: 1px; margin-bottom: 1px;">\n' +
                                                    '   <input style="margin-left: 5px;" type="radio" id="izq-der-izq" name="align" value="izq-der-izq" />\n' +
                                                    '   <label for="izq-der-izq">' +
                                                    '       <i class="mce-ico mce-i- be-ico_img_left" style="width: 20px;height: 21px;"></i>' +
                                                    '       <i class="mce-ico mce-i- be-ico_img_right" style="width: 20px;height: 21px;"></i>' +
                                                    '       <i class="mce-ico mce-i- be-ico_img_left" style="width: 20px;height: 21px;"></i>' +
                                                    '   </label>\n' +
                                                    '</div>' +
                                                    '<div style="margin-left: 1px; margin-bottom: 1px;">\n' +
                                                    '   <input style="margin-left: 5px;" type="radio" id="center" name="align" value="center" />\n' +
                                                    '   <label for="center">' +
                                                    '       <i class="mce-ico mce-i- be-ico_img" style="width: 20px;height: 21px;"></i>' +
                                                    '       <i class="mce-ico mce-i- be-ico_img" style="width: 20px;height: 21px;"></i>' +
                                                    '       <i class="mce-ico mce-i- be-ico_img" style="width: 20px;height: 21px;"></i>' +
                                                    '   </label>\n' +
                                                    '</div>'
                                            },
                                            {
                                                type: 'label',
                                                html: ' <hr style="border: 0;border-top: 1px solid #dcdcde;border-bottom: 1px solid #f6f7f7;">' +
                                                    '   <p>Imágen 1</p>'
                                            },
                                            {
                                                type: 'textbox',
                                                name: 'textBoxTextImg1',
                                                id: 'textBoxTextImg1',
                                                label: 'Texto',
                                                value: 'Texto',
                                                placeholder: 'Texto'
                                            },
                                            {
                                                type: 'textbox',
                                                name: 'textBoxURLImg1',
                                                id: 'textBoxURLImg1',
                                                label: 'URL',
                                                placeholder: 'https://bibliotecaenigmas.com/wp-content/themes/sahifa/library/images/images/no-image.jpg',
                                                minWidth: 300,
                                                value: 'https://bibliotecaenigmas.com/wp-content/themes/sahifa/library/images/images/no-image.jpg'
                                            },
                                            {
                                                type: 'button',
                                                name: 'buttonImg1',
                                                id: 'buttonImg1',
                                                text: 'Seleccionar imágen',
                                                value: null,

                                                onclick: function () {
                                                    let mediaUploader;
                                                    if (mediaUploader) {
                                                        mediaUploader.open();
                                                        return;
                                                    }
                                                    mediaUploader = wp.media.frames.fle_frame = wp.media({
                                                        title: 'Añadir imágen a la derecha',
                                                        button: {
                                                            text: 'Añadir'
                                                        },
                                                        multiple: false
                                                    })
                                                    mediaUploader.on('select', function () {
                                                        attachment = mediaUploader.state().get('selection').first().toJSON();
                                                        let textBoxURLImg1 = document.querySelector('#textBoxURLImg1');
                                                        textBoxURLImg1.value = attachment['url'];
                                                    });
                                                    mediaUploader.open();
                                                }
                                            },
                                            {
                                                type: 'label',
                                                html: ' <hr style="border: 0;border-top: 1px solid #dcdcde;border-bottom: 1px solid #f6f7f7;">' +
                                                    '   <p>Imágen 2</p>'
                                            },
                                            {
                                                type: 'textbox',
                                                name: 'textBoxTextImg2',
                                                id: 'textBoxTextImg2',
                                                label: 'Texto',
                                                value: 'Texto',
                                                placeholder: 'Texto'
                                            },
                                            {
                                                type: 'textbox',
                                                name: 'textBoxURLImg2',
                                                id: 'textBoxURLImg2',
                                                label: 'URL',
                                                placeholder: 'https://bibliotecaenigmas.com/wp-content/themes/sahifa/library/images/images/no-image.jpg',
                                                minWidth: 300,
                                                value: 'https://bibliotecaenigmas.com/wp-content/themes/sahifa/library/images/images/no-image.jpg'
                                            },
                                            {
                                                type: 'button',
                                                name: 'buttonImg2',
                                                id: 'buttonImg2',
                                                text: 'Seleccionar imágen',
                                                value: null,

                                                onclick: function () {
                                                    let mediaUploader;
                                                    if (mediaUploader) {
                                                        mediaUploader.open();
                                                        return;
                                                    }
                                                    mediaUploader = wp.media.frames.fle_frame = wp.media({
                                                        title: 'Añadir imágen a la derecha',
                                                        button: {
                                                            text: 'Añadir'
                                                        },
                                                        multiple: false
                                                    })
                                                    mediaUploader.on('select', function () {
                                                        attachment = mediaUploader.state().get('selection').first().toJSON();
                                                        let textBoxURLImg2 = document.querySelector('#textBoxURLImg2');
                                                        textBoxURLImg2.value = attachment['url'];
                                                    });
                                                    mediaUploader.open();
                                                }
                                            },
                                            {
                                                type: 'label',
                                                html: ' <hr style="border: 0;border-top: 1px solid #dcdcde;border-bottom: 1px solid #f6f7f7;">' +
                                                    '   <p>Imágen 3</p>'
                                            },
                                            {
                                                type: 'textbox',
                                                name: 'textBoxTextImg3',
                                                id: 'textBoxTextImg3',
                                                label: 'Texto',
                                                value: 'Texto',
                                                placeholder: 'Texto'
                                            },
                                            {
                                                type: 'textbox',
                                                name: 'textBoxURLImg3',
                                                id: 'textBoxURLImg3',
                                                label: 'URL',
                                                placeholder: 'https://bibliotecaenigmas.com/wp-content/themes/sahifa/library/images/images/no-image.jpg',
                                                minWidth: 300,
                                                value: 'https://bibliotecaenigmas.com/wp-content/themes/sahifa/library/images/images/no-image.jpg'
                                            },
                                            {
                                                type: 'button',
                                                name: 'buttonImg3',
                                                id: 'buttonImg3',
                                                text: 'Seleccionar imágen',
                                                value: null,

                                                onclick: function () {
                                                    let mediaUploader;
                                                    if (mediaUploader) {
                                                        mediaUploader.open();
                                                        return;
                                                    }
                                                    mediaUploader = wp.media.frames.fle_frame = wp.media({
                                                        title: 'Añadir imágen a la derecha',
                                                        button: {
                                                            text: 'Añadir'
                                                        },
                                                        multiple: false
                                                    })
                                                    mediaUploader.on('select', function () {
                                                        attachment = mediaUploader.state().get('selection').first().toJSON();
                                                        let textBoxURLImg3 = document.querySelector('#textBoxURLImg3');
                                                        textBoxURLImg3.value = attachment['url'];
                                                    });
                                                    mediaUploader.open();
                                                }
                                            },
                                        ],
                                        onsubmit: function (e) {
                                            let value = document.querySelector('input[name="align"]:checked').value;
                                            let html1, html2, html3;

                                            if (value === 'izq-der-izq') {
                                                html1 = 'style="transform: rotate(-5deg) !important;';
                                                html2 = 'style="transform: rotate(5deg) !important;';
                                                html3 = 'style="transform: rotate(-5deg) !important;';
                                            } else if (value === 'der-izq-der') {
                                                html1 = 'style="transform: rotate(5deg) !important;';
                                                html2 = 'style="transform: rotate(-5deg) !important;';
                                                html3 = 'style="transform: rotate(5deg) !important;';
                                            } else {
                                                html1 = 'style="transform: rotate(0deg) !important;';
                                                html2 = 'style="transform: rotate(0deg) !important;';
                                                html3 = 'style="transform: rotate(0deg) !important;';
                                            }

                                            editor.insertContent('' +
                                                '<div class="row_ mt20 mb20">\n\n' +
                                                '   <div class="col_-xxl-4 col_-xl-4 col_-md-4 col_-sm-6 col_xs-12 text-center">\n' +
                                                '       <figure class="wp-caption aligncenter" ' + html1 +' ">\n' +
                                                '           <a href="' + e.data.textBoxURLImg1 + '">\n' +
                                                '               <img class="wp-image size-full" title="' + e.data.textBoxTextImg1 + '" src="' + e.data.textBoxURLImg1 + '" alt="' + e.data.textBoxTextImg1 + '" />\n' +
                                                '           </a>\n' +
                                                '           <div class="wp-caption-text">' + e.data.textBoxTextImg1 + '</div>' +
                                                '       </figure>\n' +
                                                '   </div>\n' +
                                                '   <div class="col_-xxl-4 col_-xl-4 col_-md-4 col_-sm-6 col_xs-12 text-center">\n' +
                                                '       <figure class="wp-caption aligncenter" ' + html2 +' ">\n' +
                                                '           <a href="' + e.data.textBoxURLImg2 + '">\n' +
                                                '               <img class="wp-image size-full" title="' + e.data.textBoxTextImg2 + '" src="' + e.data.textBoxURLImg2 + '" alt="' + e.data.textBoxTextImg2 + '" />\n' +
                                                '           </a>\n' +
                                                '           <div class="wp-caption-text">' + e.data.textBoxTextImg2 + '</div>' +
                                                '       </figure>\n' +
                                                '   </div>\n' +
                                                '   <div class="col_-xxl-4 col_-xl-4 col_-md-4 col_-sm-12 col_xs-12 text-center">\n' +
                                                '       <figure class="wp-caption aligncenter" ' + html3 +' ">\n' +
                                                '           <a href="' + e.data.textBoxURLImg3 + '">\n' +
                                                '               <img class="wp-image size-full" title="' + e.data.textBoxTextImg3 + '" src="' + e.data.textBoxURLImg3 + '" alt="' + e.data.textBoxTextImg3 + '" />\n' +
                                                '           </a>\n' +
                                                '           <div class="wp-caption-text">' + e.data.textBoxTextImg3 + '</div>' +
                                                '       </figure>\n' +
                                                '   </div>\n' +
                                                '</div>\n\n' +
                                                '<br>');
                                        },
                                    });
                                }
                            },
                            {
                                text: 'Insertar 4',
                                icon: ' be-ico_img_4',
                                onclick: function () {
                                    editor.windowManager.open({
                                        title: 'Añadir 4 imágenes',
                                        body: [
                                            {
                                                type: 'label',
                                                html: '' +
                                                    '<p>Alineación:</p>\n' +
                                                    '<div style="margin-left: 1px; margin-bottom: 1px;">\n' +
                                                    '   <input style="margin-left: 5px;" type="radio" id="derizqderizq" name="align" value="derizqderizq" checked />\n' +
                                                    '   <label for="derizqderizq">' +
                                                    '       <i class="mce-ico mce-i- be-ico_img_right" style="width: 20px;height: 21px;"></i>' +
                                                    '       <i class="mce-ico mce-i- be-ico_img_left" style="width: 20px;height: 21px;"></i>' +
                                                    '       <i class="mce-ico mce-i- be-ico_img_right" style="width: 20px;height: 21px;"></i>' +
                                                    '       <i class="mce-ico mce-i- be-ico_img_left" style="width: 20px;height: 21px;"></i>' +
                                                    '   </label>' +
                                                    '  </div>\n' +
                                                    '<div style="margin-left: 1px; margin-bottom: 1px;">\n' +
                                                    '   <input style="margin-left: 5px;" type="radio" id="izqderizqder" name="align" value="izqderizqder" />\n' +
                                                    '   <label for="izqderizqder">' +
                                                    '       <i class="mce-ico mce-i- be-ico_img_left" style="width: 20px;height: 21px;"></i>' +
                                                    '       <i class="mce-ico mce-i- be-ico_img_right" style="width: 20px;height: 21px;"></i>' +
                                                    '       <i class="mce-ico mce-i- be-ico_img_left" style="width: 20px;height: 21px;"></i>' +
                                                    '       <i class="mce-ico mce-i- be-ico_img_right" style="width: 20px;height: 21px;"></i>' +
                                                    '   </label>\n' +
                                                    '</div>' +
                                                    '<div style="margin-left: 1px; margin-bottom: 1px;">\n' +
                                                    '   <input style="margin-left: 5px;" type="radio" id="center" name="align" value="center" />\n' +
                                                    '   <label for="center">' +
                                                    '       <i class="mce-ico mce-i- be-ico_img" style="width: 20px;height: 21px;"></i>' +
                                                    '       <i class="mce-ico mce-i- be-ico_img" style="width: 20px;height: 21px;"></i>' +
                                                    '       <i class="mce-ico mce-i- be-ico_img" style="width: 20px;height: 21px;"></i>' +
                                                    '       <i class="mce-ico mce-i- be-ico_img" style="width: 20px;height: 21px;"></i>' +
                                                    '   </label>\n' +
                                                    '</div>'
                                            },
                                            {
                                                type: 'label',
                                                html: ' <hr style="border: 0;border-top: 1px solid #dcdcde;border-bottom: 1px solid #f6f7f7;">' +
                                                    '   <p>Imágen 1</p>'
                                            },
                                            {
                                                type: 'textbox',
                                                name: 'textBoxTextImg1',
                                                id: 'textBoxTextImg1',
                                                label: 'Texto',
                                                value: 'Texto',
                                                placeholder: 'Texto'
                                            },
                                            {
                                                type: 'textbox',
                                                name: 'textBoxURLImg1',
                                                id: 'textBoxURLImg1',
                                                label: 'URL',
                                                placeholder: 'https://bibliotecaenigmas.com/wp-content/themes/sahifa/library/images/images/no-image.jpg',
                                                minWidth: 300,
                                                value: 'https://bibliotecaenigmas.com/wp-content/themes/sahifa/library/images/images/no-image.jpg'
                                            },
                                            {
                                                type: 'button',
                                                name: 'buttonImg1',
                                                id: 'buttonImg1',
                                                text: 'Seleccionar imágen',
                                                value: null,

                                                onclick: function () {
                                                    let mediaUploader;
                                                    if (mediaUploader) {
                                                        mediaUploader.open();
                                                        return;
                                                    }
                                                    mediaUploader = wp.media.frames.fle_frame = wp.media({
                                                        title: 'Añadir imágen a la derecha',
                                                        button: {
                                                            text: 'Añadir'
                                                        },
                                                        multiple: false
                                                    })
                                                    mediaUploader.on('select', function () {
                                                        attachment = mediaUploader.state().get('selection').first().toJSON();
                                                        let textBoxURLImg1 = document.querySelector('#textBoxURLImg1');
                                                        textBoxURLImg1.value = attachment['url'];
                                                    });
                                                    mediaUploader.open();
                                                }
                                            },
                                            {
                                                type: 'label',
                                                html: ' <hr style="border: 0;border-top: 1px solid #dcdcde;border-bottom: 1px solid #f6f7f7;">' +
                                                    '   <p>Imágen 2</p>'
                                            },
                                            {
                                                type: 'textbox',
                                                name: 'textBoxTextImg2',
                                                id: 'textBoxTextImg2',
                                                label: 'Texto',
                                                value: 'Texto',
                                                placeholder: 'Texto'
                                            },
                                            {
                                                type: 'textbox',
                                                name: 'textBoxURLImg2',
                                                id: 'textBoxURLImg2',
                                                label: 'URL',
                                                placeholder: 'https://bibliotecaenigmas.com/wp-content/themes/sahifa/library/images/images/no-image.jpg',
                                                minWidth: 300,
                                                value: 'https://bibliotecaenigmas.com/wp-content/themes/sahifa/library/images/images/no-image.jpg'
                                            },
                                            {
                                                type: 'button',
                                                name: 'buttonImg2',
                                                id: 'buttonImg2',
                                                text: 'Seleccionar imágen',
                                                value: null,

                                                onclick: function () {
                                                    let mediaUploader;
                                                    if (mediaUploader) {
                                                        mediaUploader.open();
                                                        return;
                                                    }
                                                    mediaUploader = wp.media.frames.fle_frame = wp.media({
                                                        title: 'Añadir imágen a la derecha',
                                                        button: {
                                                            text: 'Añadir'
                                                        },
                                                        multiple: false
                                                    })
                                                    mediaUploader.on('select', function () {
                                                        attachment = mediaUploader.state().get('selection').first().toJSON();
                                                        let textBoxURLImg2 = document.querySelector('#textBoxURLImg2');
                                                        textBoxURLImg2.value = attachment['url'];
                                                    });
                                                    mediaUploader.open();
                                                }
                                            },
                                            {
                                                type: 'label',
                                                html: ' <hr style="border: 0;border-top: 1px solid #dcdcde;border-bottom: 1px solid #f6f7f7;">' +
                                                    '   <p>Imágen 3</p>'
                                            },
                                            {
                                                type: 'textbox',
                                                name: 'textBoxTextImg3',
                                                id: 'textBoxTextImg3',
                                                label: 'Texto',
                                                value: 'Texto',
                                                placeholder: 'Texto'
                                            },
                                            {
                                                type: 'textbox',
                                                name: 'textBoxURLImg3',
                                                id: 'textBoxURLImg3',
                                                label: 'URL',
                                                placeholder: 'https://bibliotecaenigmas.com/wp-content/themes/sahifa/library/images/images/no-image.jpg',
                                                minWidth: 300,
                                                value: 'https://bibliotecaenigmas.com/wp-content/themes/sahifa/library/images/images/no-image.jpg'
                                            },
                                            {
                                                type: 'button',
                                                name: 'buttonImg3',
                                                id: 'buttonImg3',
                                                text: 'Seleccionar imágen',
                                                value: null,

                                                onclick: function () {
                                                    let mediaUploader;
                                                    if (mediaUploader) {
                                                        mediaUploader.open();
                                                        return;
                                                    }
                                                    mediaUploader = wp.media.frames.fle_frame = wp.media({
                                                        title: 'Añadir imágen a la derecha',
                                                        button: {
                                                            text: 'Añadir'
                                                        },
                                                        multiple: false
                                                    })
                                                    mediaUploader.on('select', function () {
                                                        attachment = mediaUploader.state().get('selection').first().toJSON();
                                                        let textBoxURLImg3 = document.querySelector('#textBoxURLImg3');
                                                        textBoxURLImg3.value = attachment['url'];
                                                    });
                                                    mediaUploader.open();
                                                }
                                            },
                                            {
                                                type: 'label',
                                                html: ' <hr style="border: 0;border-top: 1px solid #dcdcde;border-bottom: 1px solid #f6f7f7;">' +
                                                    '   <p>Imágen 4</p>'
                                            },
                                            {
                                                type: 'textbox',
                                                name: 'textBoxTextImg4',
                                                id: 'textBoxTextImg4',
                                                label: 'Texto',
                                                value: 'Texto',
                                                placeholder: 'Texto'
                                            },
                                            {
                                                type: 'textbox',
                                                name: 'textBoxURLImg4',
                                                id: 'textBoxURLImg4',
                                                label: 'URL',
                                                placeholder: 'https://bibliotecaenigmas.com/wp-content/themes/sahifa/library/images/images/no-image.jpg',
                                                minWidth: 300,
                                                value: 'https://bibliotecaenigmas.com/wp-content/themes/sahifa/library/images/images/no-image.jpg'
                                            },
                                            {
                                                type: 'button',
                                                name: 'buttonImg4',
                                                id: 'buttonImg4',
                                                text: 'Seleccionar imágen',
                                                value: null,

                                                onclick: function () {
                                                    let mediaUploader;
                                                    if (mediaUploader) {
                                                        mediaUploader.open();
                                                        return;
                                                    }
                                                    mediaUploader = wp.media.frames.fle_frame = wp.media({
                                                        title: 'Añadir imágen a la derecha',
                                                        button: {
                                                            text: 'Añadir'
                                                        },
                                                        multiple: false
                                                    })
                                                    mediaUploader.on('select', function () {
                                                        attachment = mediaUploader.state().get('selection').first().toJSON();
                                                        let textBoxURLImg4 = document.querySelector('#textBoxURLImg4');
                                                        textBoxURLImg4.value = attachment['url'];
                                                    });
                                                    mediaUploader.open();
                                                }
                                            },
                                        ],
                                        onsubmit: function (e) {
                                            let value = document.querySelector('input[name="align"]:checked').value;
                                            let html1, html2, html3, html4;
                                            console.log(value)

                                            if (value === 'izqderizqder') {
                                                html1 = 'style="transform: rotate(-5deg) !important;';
                                                html2 = 'style="transform: rotate(5deg) !important;';
                                                html3 = 'style="transform: rotate(-5deg) !important;';
                                                html4 = 'style="transform: rotate(5deg) !important;';
                                            } else if (value === 'derizqderizq') {
                                                html1 = 'style="transform: rotate(5deg) !important;';
                                                html2 = 'style="transform: rotate(-5deg) !important;';
                                                html3 = 'style="transform: rotate(5deg) !important;';
                                                html4 = 'style="transform: rotate(-5deg) !important;';
                                            } else {
                                                html1 = 'style="transform: rotate(0deg) !important;';
                                                html2 = 'style="transform: rotate(0deg) !important;';
                                                html3 = 'style="transform: rotate(0deg) !important;';
                                                html4 = 'style="transform: rotate(0deg) !important;';
                                            }

                                            editor.insertContent('' +
                                                '<div class="row_ mt20 mb20">\n\n' +
                                                '   <div class="col_-xxl-3 col_-xl-3 col_-md-3 col_-sm-6 col_xs-12 text-center">\n' +
                                                '       <figure class="wp-caption aligncenter" ' + html1 + ' ">\n' +
                                                '           <a href="' + e.data.textBoxURLImg1 + '">\n' +
                                                '               <img class="wp-image size-full" title="' + e.data.textBoxTextImg1 + '" src="' + e.data.textBoxURLImg1 + '" alt="' + e.data.textBoxTextImg1 + '" />\n' +
                                                '           </a>\n' +
                                                '           <div class="wp-caption-text">' + e.data.textBoxTextImg1 + '</div>' +
                                                '       </figure>\n' +
                                                '   </div>\n' +
                                                '   <div class="col_-xxl-3 col_-xl-3 col_-md-3 col_-sm-6 col_xs-12 text-center">\n' +
                                                '       <figure class="wp-caption aligncenter" ' + html2 + ' ">\n' +
                                                '           <a href="' + e.data.textBoxURLImg2 + '">\n' +
                                                '               <img class="wp-image size-full" title="' + e.data.textBoxTextImg2 + '" src="' + e.data.textBoxURLImg2 + '" alt="' + e.data.textBoxTextImg2 + '" />\n' +
                                                '           </a>\n' +
                                                '           <div class="wp-caption-text">' + e.data.textBoxTextImg2 + '</div>' +
                                                '       </figure>\n' +
                                                '   </div>\n' +
                                                '   <div class="col_-xxl-3 col_-xl-3 col_-md-3 col_-sm-6 col_xs-12 text-center">\n' +
                                                '       <figure class="wp-caption aligncenter" ' + html3 + ' ">\n' +
                                                '               <a href="' + e.data.textBoxURLImg3 + '">\n' +
                                                '                   <img class="wp-image size-full" title="' + e.data.textBoxTextImg3 + '" src="' + e.data.textBoxURLImg3 + '" alt="' + e.data.textBoxTextImg3 + '" />\n' +
                                                '               </a>\n' +
                                                '           <div class="wp-caption-text">' + e.data.textBoxTextImg3 + '</div>' +
                                                '       </figure>\n' +
                                                '   </div>\n' +
                                                '   <div class="col_-xxl-3 col_-xl-3 col_-md-3 col_-sm-6 col_xs-12 text-center">\n' +
                                                '       <figure class="wp-caption aligncenter" ' + html4 + ' ">\n' +
                                                '           <a href="' + e.data.textBoxURLImg4 + '">\n' +
                                                '               <img class="wp-image size-full" title="' + e.data.textBoxTextImg4 + '" src="' + e.data.textBoxURLImg4 + '" alt="' + e.data.textBoxTextImg4 + '" />\n' +
                                                '           </a>\n' +
                                                '       <div class="wp-caption-text">' + e.data.textBoxTextImg4 + '</div>' +
                                                '       </figure>\n' +
                                                '   </div>\n' +
                                                '</div>\n\n' +
                                                '<br>');
                                        },
                                    });
                                }
                            },
                        ]
                },
                {
                    text: 'Líneas',
                    icon: ' be-ico_lines',
                    menu: [
                        {
                            text: 'Línea',
                            icon: ' be-ico_lines_p',
                            onclick: function () {
                                let changeSettings = false;
                                let htmlCode = '';
                                editor.windowManager.open({
                                    title: 'Línea personalizada',
                                    minWidth: 200,
                                    body: [
                                        {
                                            type: 'label',
                                            html: ' <span style="top: 44px; position: fixed;">' +
                                                '       <label for="widthLine">Ancho (px)</label>' +
                                                '           <input  id="widthLine" name="widthLine" value="1" ' +
                                                '                   placeholder="Introduce un valor en pixeles" ' +
                                                '                   class="mce-textbox mce-abs-layout-item mce-last" ' +
                                                '                   aria-labelledby="widthLine" ' +
                                                '                   title="Escribe un valor en pixeles" ' +
                                                '                   style="left: 82px; top: 0; width:251px; height: 28px;">' +
                                                '   </span>'
                                        },
                                        {
                                            type: 'label',
                                            html: '<span style="line-height: 49px; left: 15px;top: 42px; ' +
                                                '                height: 49px; position: sticky;">' +
                                                '       <label for="styleLine" style="margin-right: 39px;">Estilo</label>' +
                                                '           <select id="styleLine" ' +
                                                '                   title="Selecciona un estilo" ' +
                                                '                   name="styleLine" ' +
                                                '                   style=" border: 1px solid #dcdcde;\n' +
                                                '                           border-radius: 0;\n' +
                                                '                           box-shadow: inset 0 1px 2px rgba(0, 0, 0, .07);\n' +
                                                '                           padding: 0 123px 0 4px;\n' +
                                                '                           margin-left: 5px;\n' +
                                                '                           min-height: 30px;\n' +
                                                '                           line-height: 1.714286;\n' +
                                                '                           margin-bottom: 17px;\n' +
                                                '                           width: 133px;\n' +
                                                '                           -webkit-appearance: none;\n' +
                                                '                           background: #fff url(data:image/svg+xml;charset=US-ASCII,%3Csvg%20width%3D%2220%22%20height%3D%2220%22%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%3E%3Cpath%20d%3D%22M5%206l5%205%205-5%202%201-7%207-7-7%202-1z%22%20fill%3D%22%23555%22%2F%3E%3C%2Fsvg%3E) no-repeat right 5px top 55%;\n' +
                                                '                           background-size: 16px 16px;\n' +
                                                '                           cursor: pointer;\n' +
                                                '                           vertical-align: middle;">' +
                                                '               <option selected value="solid">Solid</option>' +
                                                '               <option value="dotted">Dotted</option>' +
                                                '               <option value="dashed">Dashed</option>' +
                                                '               <option value="double">Double</option>' +
                                                '               <option value="groove">Grove</option>' +
                                                '               <option value="inset">Inset</option>' +
                                                '               <option value="ridge">Ridge</option>' +
                                                '           </select>' +
                                                '   </span>',
                                        },
                                        {
                                            type: 'label',
                                            html: ' <label for="colorPickerLine">Color:</label>\n' +
                                                '   <input  type="color" id="colorPickerLine" name="colorPickerLine" value="#2d2d2d" ' +
                                                '           style=" inline-size: 50px;\n' +
                                                '                   block-size: 27px;\n' +
                                                '                   box-sizing: border-box;\n' +
                                                '                   background-color: buttonface;\n' +
                                                '                   color: buttontext;\n' +
                                                '                   border-width: 1px;\n' +
                                                '                   border-color: #dcdcde;\n' +
                                                '                   padding: 0 2px;\n' +
                                                '                   margin-left: 40px;\n' +
                                                '                   margin-top: 1px;">' +
                                                '   <input id="colorCodeLine" ' +
                                                '          placeholder="Introduce un valor válido" disabled="disabled" ' +
                                                '          value="#2d2d2d" aria-disabled="true"' +
                                                '          class="mce-textbox mce-abs-layout-item mce-last mce-disabled" ' +
                                                '          aria-labelledby="colorCodeLine-l" ' +
                                                '          style="left: 152px; top: 0; width: 138px; height: 28px;">',
                                        },
                                        {
                                            type: 'label',
                                            html: ' <p id="demoLineError" style="color: red; text-align: center; display: none">¡Valor no válido!</p>' +
                                                '   <hr id="demoLine" ' +
                                                '       style="display: block;' +
                                                '              border-bottom-width: 1px !important;' +
                                                '              border-bottom-style: solid !important;' +
                                                '              border-bottom-color: rgb(45, 45, 45) !important;' +
                                                '              overflow: hidden !important;' +
                                                '              clear: both !important;' +
                                                '              margin-bottom: 10px !important;' +
                                                '              margin-top: 10px !important;">',
                                        },
                                    ],
                                    oninput: function (editor) {

                                        let widthLine = document.getElementById('widthLine');
                                        let styleLine = document.getElementById('styleLine');
                                        let colorPickerLine = document.getElementById('colorPickerLine');
                                        let colorCodeLine = document.getElementById('colorCodeLine');
                                        let demoLine = document.getElementById('demoLine');
                                        let demoLineError = document.getElementById('demoLineError');

                                        // If select color with color picker, assign value to color code line control
                                        if (colorPickerLine.value) {
                                            colorCodeLine.value = colorPickerLine.value;
                                        }

                                        // Replace anything that is not a number with an empty string
                                        let widthLine_ = widthLine.value.replace(/[^0-9]/g, 'false');

                                        // Change demo line
                                        if (widthLine_.includes('false') || widthLine.value === '') {
                                            demoLineError.style.display = 'block';
                                            demoLine.style.display = 'none';
                                        } else {
                                            demoLineError.style.display = 'none';
                                        }
                                        htmlCode = demoLine.style.cssText = 'border-bottom-width: ' + widthLine.value + 'px !important;' +
                                            'border-bottom-style: ' + styleLine.value + ' !important;' +
                                            'border-bottom-color:' + colorPickerLine.value + ' !important;' +
                                            'overflow: hidden !important;' +
                                            'clear: both !important;' +
                                            'margin-bottom: 10px !important;' +
                                            'margin-top: 10px !important;';
                                    },
                                    onsubmit: function (e) {
                                        editor.insertContent('<hr style="' + htmlCode + '">');
                                    },
                                });
                            }
                        },
                        {
                            text: 'Línea solida',
                            icon: ' be-ico_lines',
                            onclick: function () {
                                editor.insertContent('<hr style="border-bottom: 1px solid #000000 !important; ' +
                                    '                            margin-bottom: 20px !important; ' +
                                    '                            overflow: hidden !important; ' +
                                    '                            clear: both !important;">');
                            }
                        },
                        {
                            text: 'Línea punteada',
                            icon: ' be-ico_lines_dotted',
                            onclick: function () {
                                editor.insertContent('<hr style="border-bottom: 1px dotted #000000 !important; ' +
                                    '                            margin-bottom: 20px !important; ' +
                                    '                            overflow: hidden !important; ' +
                                    '                            clear: both !important;">');
                            }
                        },
                        {
                            text: 'Línea discontinua',
                            icon: ' be-ico_lines_dashed',
                            onclick: function () {
                                editor.insertContent('<hr style="border-bottom: 1px dashed #000000 !important; ' +
                                    '                            margin-bottom: 20px !important; ' +
                                    '                            overflow: hidden !important; ' +
                                    '                            clear: both !important;">');
                            }
                        },

                    ]
                },
                {
                    text: 'Columnas',
                    icon: ' be-ico_cols',
                    tooltip: 'Insertar columnas',
                    menu:
                        [
                            {
                                text: '1 Columna',
                                icon: ' be-ico_cols_1',
                                onclick: function () {
                                    editor.insertContent('<div class="row_">\n' +
                                        '<div class="col_-xxl-12 col_-xl-12 col_-md-12 col_-sm-12 col_xs-12 text-center">Content column 1 of 2</div>\n' +
                                        '<br>');
                                }
                            },
                            {
                                text: '2 Columnas',
                                icon: ' be-ico_cols_2',
                                onclick: function () {
                                    editor.insertContent('<div class="row_">\n' +
                                        '<div class="col_-xxl-6 col_-xl-6 col_-md-6 col_-sm-12 col_xs-12 text-center">Content column 1 of 2</div>\n' +
                                        '<div class="col_-xxl-6 col_-xl-6 col_-md-6 col_-sm-12 col_xs-12 text-center">Content column 2 of 2</div>\n' +
                                        '</div>\n' +
                                        '<br>');
                                }
                            },
                            {
                                text: '3 Columnas',
                                icon: ' be-ico_cols_3',
                                onclick: function () {
                                    editor.insertContent('<div class="row_">' +
                                        '<div class="col_-xxl-4 col_-xl-4 col_-md-4 col_-sm-12 col_xs-12 text-center">Content column 1 of 3</div>' +
                                        '<div class="col_-xxl-4 col_-xl-4 col_-md-4 col_-sm-12 col_xs-12 text-center">Content column 2 of 3</div>' +
                                        '<div class="col_-xxl-4 col_-xl-4 col_-md-4 col_-sm-12 col_xs-12 text-center">Content column 3 of 3</div>' +
                                        '</div>' +
                                        '<br>');
                                }
                            },
                            {
                                text: '4 Columnas',
                                icon: ' be-ico_cols_4',
                                onclick: function () {
                                    editor.insertContent('<div class="row_">\n' +
                                        '<div class="col_-xxl-3 col_-xl-3 col_-md-3 col_-sm-12 col_xs-12 text-center">Content column 1 of 4</div>\n' +
                                        '<div class="col_-xxl-3 col_-xl-3 col_-md-3 col_-sm-12 col_xs-12 text-center">Content column 2 of 4</div>\n' +
                                        '<div class="col_-xxl-3 col_-xl-3 col_-md-3 col_-sm-12 col_xs-12 text-center">Content column 3 of 4</div>\n' +
                                        '<div class="col_-xxl-3 col_-xl-3 col_-md-3 col_-sm-12 col_xs-12 text-center">Content column 4 of 4</div>\n' +
                                        '</div>\n' +
                                        '<br>');
                                }
                            },
                        ]
                },
                {
                    text: 'Símbolos',
                    icon: ' be-ico_symbols',
                    menu: [
                        {
                            text: '«Lorem»',
                            icon: ' be-ico_symbols_quotes',
                            onclick: function () {
                                editor.insertContent('&nbsp;«Lorem»&nbsp;');
                            }
                        },
                        {
                            text: '«',
                            icon: ' be-ico_symbols_quote_left',
                            onclick: function () {
                                editor.insertContent('«');
                            }
                        },
                        {
                            text: '»',
                            icon: ' be-ico_symbols_quote_right',
                            onclick: function () {
                                editor.insertContent('»');
                            }
                        },
                        {
                            text: '—',
                            icon: ' be-ico_symbols_dash',
                            onclick: function () {
                                editor.insertContent('—');
                            }
                        },
                        {
                            text: 'Δ',
                            icon: ' be-ico_symbols_alpha',
                            onclick: function () {
                                editor.insertContent('Δ');
                            }
                        },
                        {
                            text: 'Φ',
                            icon: ' be-ico_symbols_phi',
                            onclick: function () {
                                editor.insertContent('Φ');
                            }
                        },
                        {
                            text: '∴',
                            icon: ' be-ico_symbols_threepointed',
                            onclick: function () {
                                editor.insertContent('∴');
                            }
                        },
                    ]
                },
                {
                    text: 'Tabla',
                    icon: ' be-ico_table',
                    menu: [
                        {
                            text: 'Tabla',
                            icon: ' be-ico_table',
                            onclick: function () {
                                editor.windowManager.open({
                                    height: 250,
                                    width: 410,
                                    title: 'Insertar tabla',
                                    body: [
                                        {
                                            type: 'textbox',
                                            name: 'titleTextTable',
                                            id: 'titleTextTable',
                                            label: 'Título',
                                            value: 'Título',
                                            placeholder: 'Título',
                                            disabled: false,
                                        },
                                        {
                                            type: 'checkbox',
                                            name: 'titleStatusTable',
                                            id: 'titleStatusTable',
                                            label: 'Habilitar',
                                            checked: true,
                                        },
                                        {
                                            type: 'label',
                                            name: 'separatorTable1',
                                            id: 'separatorTable1',
                                            text: '',
                                            html: '<hr style="height: 1px;\n' +
                                                '    background-color: #dcdcde;">',
                                        },
                                        {
                                            type: 'checkbox',
                                            name: 'topHeadingTable',
                                            id: 'topHeadingTable',
                                            label: 'Encabezados superiores',
                                            checked: true,
                                        },
                                        {
                                            type: 'checkbox',
                                            name: 'rightHeadingTable',
                                            id: 'rightHeadingTable',
                                            label: 'Encabezados laterales',
                                            checked: true,
                                        },
                                        {
                                            type: 'label',
                                            name: 'separatorTable2',
                                            id: 'separatorTable2',
                                            text: '',
                                            html: '<hr style="height: 1px;\n' +
                                                '    background-color: #dcdcde;">',
                                        },
                                        {
                                            type: 'label',
                                            html: '<span style="position: fixed; top:205px;">' +
                                                '       <label  for="rowsTable">Filas</label>' +
                                                '       <input  class="mce-textbox mce-abs-layout-item mce-last" ' +
                                                '               style=" margin-left: 150px;\n' +
                                                '                       width: 175px;' +
                                                '                       min-height: 30px !important;' +
                                                '                       border: 1px solid #dcdcde;\n' +
                                                '                       border-radius: 0;\n' +
                                                '                       box-shadow: inset 0 1px 2px rgba(0, 0, 0, 0.07);\n' +
                                                '                       transition: .05s all ease-in-out;"' +
                                                '               type="number" id="rowsTable" name="rowsTable" ' +
                                                '               min="0" max="100" step="1" value="1">' +
                                                '   </span>'
                                        },
                                        {
                                            type: 'label',
                                            html: '<span style="position: fixed; top:245px;">' +
                                                '       <label  for="columnsTable">Columnas</label>' +
                                                '       <input  class="mce-textbox mce-abs-layout-item mce-last" ' +
                                                '               style=" margin-left: 115px;\n' +
                                                '                       width: 175px;' +
                                                '                       min-height: 30px !important;' +
                                                '                       border: 1px solid #dcdcde;\n' +
                                                '                       border-radius: 0;\n' +
                                                '                       box-shadow: inset 0 1px 2px rgba(0, 0, 0, 0.07);\n' +
                                                '                       transition: .05s all ease-in-out;"' +
                                                '               type="number" id="columnsTable" name="columnsTable" ' +
                                                '               min="0" max="100" step="1" value="1">' +
                                                '   </span>'
                                        },
                                    ],
                                    onchange: function (e) {
                                        let titleStatusTable = document.getElementById('titleStatusTable');
                                        let titleTextTable = document.getElementById('titleTextTable');
                                        let isCheckedString = titleStatusTable.getAttribute("aria-checked");
                                        titleTextTable.disabled = isCheckedString === 'true';
                                    },
                                    onsubmit: function (e) {

                                        let rowsTable = document.getElementById('rowsTable');
                                        let columnsTable = document.getElementById('columnsTable');

                                        let htmlBody = '';
                                        let htmlTitle = '';
                                        let colSpan = 0;
                                        let topHeadingTableBreak = false;

                                        rowsTable = rowsTable.value;
                                        columnsTable = columnsTable.value;

                                        // Add 1 a columns table if right heading table is true
                                        if (e.data.rightHeadingTable) {
                                            colSpan = rowsTable + 1;
                                        }

                                        // Set title table
                                        if (e.data.titleStatusTable) {
                                            htmlTitle = '<tr>' +
                                                '           <td style=" background: #2d2d2d !important; ' +
                                                '                       text-align: center; ' +
                                                '                       font-weight: normal;' +
                                                '                       text-transform: uppercase;' +
                                                '                       color: #ffffff;' +
                                                '                       text-shadow: 2px 2px 0 black;"' +
                                                '                       colspan="' + colSpan + '">'
                                                + e.data.titleTextTable +
                                                '           </td>\n' +
                                                '        </tr>';
                                        } else {
                                            htmlTitle = '';
                                        }

                                        // Set rows and columns table
                                        if (columnsTable < '1' && rowsTable < '1') {
                                            htmlBody = '<tr>' +
                                                '           <td style="text-shadow: 0 0 0 #000000;">' +
                                                '               Lorem' +
                                                '           </td>' +
                                                '       </tr>';
                                        } else {
                                            for (let i = 0; i < rowsTable; i++) {
                                                if (e.data.topHeadingTable && topHeadingTableBreak == false) {
                                                    htmlBody += '<tr>';
                                                    if (topHeadingTableBreak == false) {
                                                        htmlBody += '<td></td>';
                                                    }
                                                    for (let i = 0; i < columnsTable; i++) {
                                                        htmlBody += '<td style="background: #474747 !important;' +
                                                            '                   text-align: center;' +
                                                            '                   color: #ffffff;' +
                                                            '                   text-shadow: 2px 2px 0 black;">' +
                                                            '           T1' +
                                                            '        </td>';
                                                    }
                                                    htmlBody += '</tr>';
                                                    topHeadingTableBreak = true;
                                                }
                                                htmlBody += '<tr>';
                                                if (e.data.rightHeadingTable) { // Text on first column
                                                    htmlBody += '<td style="background: #474747 !important;' +
                                                        '                   text-align: center;' +
                                                        '                   color: #ffffff;' +
                                                        '                   text-transform: uppercase;' +
                                                        '                   text-shadow: 2px 2px 0 black;">Lorem' +
                                                        '        </td>';
                                                }
                                                for (let i = 0; i < columnsTable; i++) { // Text on body table
                                                    htmlBody += '<td style="background: #ffffff !important;' +
                                                        '                   text-align: left;' +
                                                        '                   color: #000000;' +
                                                        '                   text-shadow: 0 0 0 black;">' +
                                                        '           Lorem' +
                                                        '        </td>';
                                                }
                                                htmlBody += '</tr>';
                                            }
                                            htmlRows = '';
                                        }

                                        editor.insertContent('<table style="font-size: 1.20em;">' +
                                            '                       <tbody>' + htmlTitle + htmlBody + '</tbody>' +
                                            '                  </table>');
                                    },
                                });
                            }
                        },
                    ]
                },
                {
                    text: 'Finales',
                    icon: ' be-ico_finals',
                    menu:
                        [
                            {
                                text: 'Actualización',
                                icon: ' be-ico_finals_update',
                                onclick: function () {
                                    const today = new Date();
                                    const date = String(today.getDate()).padStart(2, '0') + '/' +
                                        String(today.getMonth() + 1).padStart(2, '0') + '/' +
                                        today.getFullYear();
                                    editor.insertContent('' +
                                        '<p style="text-align: right;' +
                                        '          margin-top: -5px !important;\n' +
                                        '          margin-bottom: 7px !important;' +
                                        '          color: white;' +
                                        '          font-size: 15px;">' +
                                        '   <span style="background: black;\n' +
                                        '                padding-top: 5px !important;\n' +
                                        '                padding-left: 5px !important;\n' +
                                        '                padding-right: 5px !important;">' +
                                        '       ÚLTIMA ACTUALIZACIÓN ' + date +
                                        '   </span>' +
                                        '</p>');
                                }
                            },
                            {
                                text: 'Por Biblioteca Enigmas ∴',
                                icon: ' be-ico_finals_be',
                                onclick: function () {
                                    editor.insertContent('' +
                                        '<p style="text-align: right;' +
                                        '          margin-top: -5px !important;\n' +
                                        '          margin-bottom: 7px !important;' +
                                        '          color: white;' +
                                        '          font-size: 15px;">' +
                                        '   <span style="background: black;\n' +
                                        '                padding-top: 5px !important;\n' +
                                        '                padding-left: 5px !important;\n' +
                                        '                padding-right: 5px !important;">' +
                                        '       POR BIBLIOTECA ENIGMAS ∴' +
                                        '   </span>' +
                                        '</p>');
                                }
                            },
                            {
                                text: 'Por G∴ C∴',
                                icon: ' be-ico_finals_gc',
                                onclick: function () {
                                    editor.insertContent('' +
                                        '<p style="text-align: right;' +
                                        '          margin-top: -5px !important;\n' +
                                        '          margin-bottom: 7px !important;' +
                                        '          color: white;' +
                                        '          font-size: 15px;">' +
                                        '   <span style="background: black;\n' +
                                        '                padding-top: 5px !important;\n' +
                                        '                padding-left: 5px !important;\n' +
                                        '                padding-right: 5px !important;">POR G∴ C∴' +
                                        '   </span>' +
                                        '</p>');
                                }
                            },
                            {
                                text: 'Creditos',
                                icon: ' be-ico_stories_credits',
                                onclick: function () {
                                    const today = new Date();
                                    const date = String(today.getDate()).padStart(2, '0') + '-' +
                                        String(today.getMonth() + 1).padStart(2, '0') + '-' +
                                        today.getFullYear();
                                    editor.insertContent('' +
                                        '<p style="text-align: right; margin-top: -5px !important; margin-bottom: 7px !important; color: white; font-size: 15px;">' +
                                        '   <span style="background: black; padding-top: 5px !important; padding-left: 5px !important; padding-right: 5px !important;">' +
                                        '       FECHA ' + date + ' / 03:33' +
                                        '       <br>' +
                                        '       ILUSTRACIÓN GENERADA POR IA<br>' +
                                        '       AUTOR G∴ C∴</span>' +
                                        '</p>');
                                }
                            },
                        ]
                },
                {
                    text: 'Libro',
                    icon: ' be-ico_books',
                    menu:
                        [
                            {
                                text: 'Sumario ∴ / Φ / Δ',
                                icon: ' be-ico_books_summary',
                                onclick: function () {
                                    editor.insertContent('' +
                                        '<hr style="border-bottom: 1px solid #000000 !important; margin-bottom: 20px !important; overflow: hidden !important; clear: both !important;" />\n' +
                                        '<h2 style="text-align: center; color: white; font-weight: normal;"><span style="background-color: black; padding-top: 5px; padding-left: 5px; padding-right: 5px;">SUMARIO ∴ / Φ / Δ</span></h2>\n' +
                                        '<ul>\n' +
                                        ' \t<li>text</li>\n' +
                                        ' \t<li>text</li>\n' +
                                        ' \t<li>text</li>\n' +
                                        ' \t<li>text</li>\n' +
                                        ' \t<li>text</li>\n' +
                                        '</ul>\n' +
                                        '<br>');
                                }
                            },
                            {
                                text: 'Muestra de remaquetación',
                                icon: ' be-ico_books_reformatting',
                                onclick: function () {
                                    editor.insertContent('' +
                                        '<hr style="border-bottom: 1px solid #000000 !important; margin-bottom: 20px !important; overflow: hidden !important; clear: both !important;" />\n' +
                                        '<h2 style="text-align: center; color: white; font-weight: normal;">' +
                                        '   <span style="background-color: black; padding-top: 5px; padding-left: 5px; padding-right: 5px;">MUESTRA DE REMAQUETACIÓN</span>' +
                                        '</h2><br>');
                                }
                            },
                            {
                                text: 'Ficha técnica',
                                icon: ' be-ico_books_tech_spe',
                                onclick: function () {
                                    editor.windowManager.open({
                                        height: 110,
                                        width: 380,
                                        title: 'Ficha técnica',
                                        body: [
                                            {
                                                type: 'label',
                                                html: '<span style="position: fixed; top:55px;">' +
                                                    '       <label  for="rowsTable">Número de datos</label>' +
                                                    '       <input  class="mce-textbox mce-abs-layout-item mce-last" ' +
                                                    '               title="Número de datos a mostrar"' +
                                                    '               style=" margin-left: 10px;\n' +
                                                    '                       width: 200px;' +
                                                    '                       min-height: 30px !important;' +
                                                    '                       border: 1px solid #dcdcde;\n' +
                                                    '                       border-radius: 0;\n' +
                                                    '                       box-shadow: inset 0 1px 2px rgba(0, 0, 0, 0.07);\n' +
                                                    '                       transition: .05s all ease-in-out;"' +
                                                    '               type="number" id="rowsTable" name="rowsTable" ' +
                                                    '               min="0" max="100" step="1" value="1">' +
                                                    '   </span>'
                                            },
                                            {
                                                type: 'label',
                                                html: '<span style="position: fixed; top:95px;">' +
                                                    '       <label  for="percentFirstColumn">Ancho datos (%)</label>' +
                                                    '       <input  class="mce-textbox mce-abs-layout-item mce-last" ' +
                                                    '               title="Ancho de la columna de datos en %"' +
                                                    '               style=" margin-left: 16px;\n' +
                                                    '                       width: 200px;' +
                                                    '                       min-height: 30px !important;' +
                                                    '                       border: 1px solid #dcdcde;\n' +
                                                    '                       border-radius: 0;\n' +
                                                    '                       box-shadow: inset 0 1px 2px rgba(0, 0, 0, 0.07);\n' +
                                                    '                       transition: .05s all ease-in-out;"' +
                                                    '               type="number" id="percentFirstColumn" name="percentFirstColumn" ' +
                                                    '               min="0" max="100" step="1" value="40">' +
                                                    '   </span>'
                                            },
                                        ],
                                        onsubmit: function (e) {

                                            let percentFirstColumn = document.getElementById('percentFirstColumn');
                                            let rowsTable = document.getElementById('rowsTable');
                                            let columnsTable = 1;

                                            let htmlBody = '';
                                            let htmlTitle = '';
                                            let colSpan = 0;

                                            rowsTable = rowsTable.value;

                                            // Add 1 a columns table if right heading table is true
                                            colSpan = rowsTable + 1;


                                            // Set title table
                                            htmlTitle = '<tr>' +
                                                '           <td style=" background: #2d2d2d !important; ' +
                                                '                       text-align: center; ' +
                                                '                       font-weight: normal;' +
                                                '                       text-transform: uppercase;' +
                                                '                       color: #ffffff;' +
                                                '                       text-shadow: 2px 2px 0 black;"' +
                                                '                       colspan="' + colSpan + '">'
                                                + 'FICHA TÉCNICA' +
                                                '           </td>\n' +
                                                '        </tr>';


                                            // Set rows and columns table
                                            if (columnsTable < '1' && rowsTable < '1') {
                                                htmlBody += '<td style="background: #ffffff !important;' +
                                                    '                   text-align: left;' +
                                                    '                   text-transform: uppercase;' +
                                                    '                   color: #000000;' +
                                                    '                   text-shadow: 0 0 0 black;">' +
                                                    '           LOREM' +
                                                    '           </td>' +
                                                    '       </tr>';
                                            } else {
                                                for (let i = 0; i < rowsTable; i++) {
                                                    htmlBody += '<tr>';
                                                    if (true) { // Text on first column
                                                        htmlBody += '<td style="background: #474747 !important;' +
                                                            '                   text-align: left;' +
                                                            '                   text-transform: uppercase;' +
                                                            '                   color: #ffffff;' +
                                                            '                   text-shadow: 2px 2px 0 black;' +
                                                            '                   width:' + percentFirstColumn.value + '%;">LOREM' +
                                                            '        </td>';
                                                    }
                                                    for (let i = 0; i < columnsTable; i++) { // Text on body table
                                                        htmlBody += '<td style="background: #ffffff !important;' +
                                                            '                   text-align: left;' +
                                                            '                   text-transform: uppercase;' +
                                                            '                   color: #000000;' +
                                                            '                   text-shadow: 0 0 0 black;">' +
                                                            '           LOREM' +
                                                            '        </td>';
                                                    }
                                                    htmlBody += '</tr>';
                                                }
                                                htmlRows = '';
                                            }

                                            editor.insertContent('<table style="font-size: 1.20em;">' +
                                                '                       <tbody>' + htmlTitle + htmlBody + '</tbody>' +
                                                '                  </table>');
                                        },
                                    });
                                }
                            },
                            {
                                text: 'Otros Mundos',
                                icon: ' be-ico_books_others',
                                onclick: function () {
                                    editor.insertContent('<p>El libro&nbsp;<em>«título del libro»</em> del autor/es<em> ' +
                                        'Nombre del autor </em>se publicó en fecha de publicación en la colección ' +
                                        '<em>«Otros mundos»</em>&nbsp;de la Editorial&nbsp;<em>Plaza &amp; Janés.&nbsp;</em>' +
                                        'Con una traducción al español por<em> TRADUCTOR </em>del título original en ' +
                                        'idioma <em>«TÍTULO ORIGINAL» </em>de año<em>.&nbsp;</em></p>\n' +
                                        '<p>Lorem Ipsum is simply dummy text of the printing and typesetting industry. ' +
                                        'Lorem Ipsum has been the industry’s standard dummy text ever since 1966.</p>\n' +
                                        '<p>– – –</p>\n' +
                                        '<p>Sed ut perspiciatis unde omnis iste natus error sit voluptatem accusantium ' +
                                        'doloremque laudantium, totam rem aperiam, eaque ipsa quae ab illo inventore ' +
                                        'veritatis et quasi architecto beatae vitae dicta sunt explicabo. Nemo enim ipsam ' +
                                        'voluptatem quia voluptas sit aspernatur aut odit aut fugit, sed quia consequuntur ' +
                                        'magni dolores eos qui ratione voluptatem sequi nesciunt. Neque porro quisquam est, ' +
                                        'qui dolorem ipsum quia dolor sit amet, consectetur, adipisci velit, sed quia ' +
                                        'non numquam eius modi tempora incidunt ut labore et dolore magnam aliquam ' +
                                        'quaerat voluptatem.</p>');
                                }
                            },
                            {
                                text: 'Digitalización',
                                icon: ' be-ico_books_digitalized',
                                onclick: function () {
                                    editor.insertContent('<p style="text-align: right;' +
                                        'margin-top: -5px !important;\n' +
                                        'margin-bottom: 7px !important;' +
                                        'color: white;' +
                                        'font-size: 15px;">' +
                                        '<span style="\n' +
                                        ' background: black;\n' +
                                        ' padding-top: 5px !important;\n' +
                                        ' padding-left: 5px !important;\n' +
                                        ' padding-right: 5px !important;">\n' +
                                        'DIGITALIZACIÓN POR BIBLIOTECA ENIGMAS ∴</span>\n' +
                                        '</p>');
                                }
                            },
                            {
                                text: 'Traducción',
                                icon: ' be-ico_books_translate',
                                onclick: function () {
                                    editor.insertContent('<p style="text-align: right;' +
                                        'margin-top: -5px !important;\n' +
                                        'margin-bottom: 7px !important;' +
                                        'color: white;' +
                                        'font-size: 15px;">' +
                                        '<span style="\n' +
                                        ' background: black;\n' +
                                        ' padding-top: 5px !important;\n' +
                                        ' padding-left: 5px !important;\n' +
                                        ' padding-right: 5px !important;">\n' +
                                        ' TRADUCCIÓN POR BIBLIOTECA ENIGMAS ∴</span>\n' +
                                        '</p>');
                                }
                            },
                            {
                                text: 'Remaquetación',
                                icon: ' be-ico_books_reformat',
                                onclick: function () {
                                    editor.insertContent('<p style="text-align: right;' +
                                        'margin-top: -5px !important;\n' +
                                        'margin-bottom: 7px !important;' +
                                        'color: white;' +
                                        'font-size: 15px;">' +
                                        '<span style="\n' +
                                        ' background: black;\n' +
                                        ' padding-top: 5px !important;\n' +
                                        ' padding-left: 5px !important;\n' +
                                        ' padding-right: 5px !important;">\n' +
                                        ' REMAQUETACIÓN POR BIBLIOTECA ENIGMAS ∴</span>\n' +
                                        '</p>');
                                }
                            },
                            {
                                text: 'Actualización',
                                icon: ' be-ico_finals_update',
                                onclick: function () {
                                    const today = new Date();
                                    const date = String(today.getDate()).padStart(2, '0') + '/' +
                                        String(today.getMonth() + 1).padStart(2, '0') + '/' +
                                        today.getFullYear();
                                    editor.insertContent('' +
                                        '<p style="text-align: right;' +
                                        '          margin-top: -5px !important;\n' +
                                        '          margin-bottom: 7px !important;' +
                                        '          color: white;' +
                                        '          font-size: 15px;">' +
                                        '   <span style="background: black;\n' +
                                        '                padding-top: 5px !important;\n' +
                                        '                padding-left: 5px !important;\n' +
                                        '                padding-right: 5px !important;">' +
                                        '       ÚLTIMA ACTUALIZACIÓN ' + date +
                                        '   </span>' +
                                        '</p>');
                                }
                            },
                        ]
                },
                {
                    text: 'Multimedia',
                    icon: ' be-ico_multimedia',
                    menu:
                        [
                            {
                                text: 'YouTube | Banner',
                                icon: ' be-ico_multimedia_banner',
                                onclick: function () {
                                    editor.windowManager.open({
                                        title: 'Seleccionar una imágen',
                                        body: [
                                            {
                                                type: 'textbox',
                                                name: 'textChannelName',
                                                id: 'textChannelName',
                                                label: 'Nombre del canal:',
                                                placeholder: 'Nombre del canal',
                                                minWidth: 300,
                                                value: 'Nombre del canal',
                                            },
                                            {
                                                type: 'textbox',
                                                name: 'textBoxURL',
                                                id: 'textBoxURL',
                                                label: 'URL de la imágen',
                                                placeholder: 'https://bibliotecaenigmas.com/wp-content/themes/sahifa/library/images/images/no-banner.jpg',
                                                minWidth: 300,
                                                value: 'https://bibliotecaenigmas.com/wp-content/themes/sahifa/library/images/images/no-banner.jpg',
                                            },
                                            {
                                                type: 'button',
                                                name: 'button',
                                                text: 'Seleccionar imágen',
                                                id: 'myButton',
                                                value: null,

                                                onclick: function () {
                                                    let mediaUploader;
                                                    if (mediaUploader) {
                                                        mediaUploader.open();
                                                        return;
                                                    }
                                                    mediaUploader = wp.media.frames.fle_frame = wp.media({
                                                        title: 'Añadir banner',
                                                        button: {
                                                            text: 'Añadir'
                                                        },
                                                        multiple: false
                                                    })
                                                    mediaUploader.on('select', function () {
                                                        attachment = mediaUploader.state().get('selection').first().toJSON();
                                                        let textBoxURL = document.querySelector('#textBoxURL');
                                                        textBoxURL.value = attachment['url'];
                                                    });
                                                    mediaUploader.open();
                                                }
                                            },
                                        ],
                                        onsubmit: function (e) {
                                            editor.insertContent('' +
                                                '<a href="' + textBoxURL.value + '">' +
                                                '   <img class="aligncenter wp-image-25929 size-full" ' +
                                                '        src="' + textBoxURL.value + '" ' +
                                                '        alt="" />' +
                                                '</a>' +
                                                '<strong>' + e.data.textChannelName + '</strong> accusantium doloremque ' +
                                                'laudantium<strong> Nombre del autor</strong> Sed ut perspiciatis unde ' +
                                                'omnis iste natus error sit voluptatem accusantium doloremque laudantium,' +
                                                ' totam rem aperiam, eaque ipsa quae ab illo inventore veritatis et quasi ' +
                                                'architecto beatae vitae dicta sunt explicabo. Nemo enim ipsam voluptatem ' +
                                                'quia voluptas sit aspernatur aut odit aut fugit, sed quia consequuntur ' +
                                                'magni dolores eos qui ratione voluptatem sequi nesciunt. Neque porro ' +
                                                'quisquam est, qui dolorem ipsum quia dolor sit amet, consectetur, ' +
                                                'adipisci velit, sed quia non numquam eius modi tempora incidunt ut ' +
                                                'labore et dolore magnam aliquam quaerat voluptatem.' +
                                                '<hr>' +
                                                '<br>');
                                        },

                                    });
                                }
                            },
                            {
                                text: 'YouTube | Autor',
                                icon: ' be-ico_multimedia_author',
                                onclick: function () {
                                    editor.windowManager.open({
                                        title: 'Nombre del autor',
                                        body: [
                                            {
                                                type: 'textbox',
                                                name: 'authorName',
                                                id: 'authorName',
                                                label: 'Nombre del autor:',
                                                placeholder: 'Autor',
                                                minWidth: 300,
                                                value: 'Autor',
                                            },
                                            {
                                                type: 'textbox',
                                                name: 'imageURL',
                                                id: 'imageURL',
                                                label: 'Imágen (200px)',
                                                placeholder: 'https://bibliotecaenigmas.com/wp-content/themes/sahifa/library/images/images/no-writer.jpg',
                                                minWidth: 300,
                                                value: 'https://bibliotecaenigmas.com/wp-content/themes/sahifa/library/images/images/no-writer.jpg',
                                            },
                                            {
                                                type: 'checkbox',
                                                name: 'noTitle',
                                                id: 'noTitle',
                                                label: 'Habilitar título',
                                                checked: true,
                                            },
                                            {
                                                type: 'button',
                                                name: 'button',
                                                text: 'Seleccionar imágen',
                                                id: 'myButton',
                                                value: null,

                                                onclick: function () {
                                                    let mediaUploader;
                                                    if (mediaUploader) {
                                                        mediaUploader.open();
                                                        return;
                                                    }
                                                    mediaUploader = wp.media.frames.fle_frame = wp.media({
                                                        title: 'Añadir imágen del autor',
                                                        button: {
                                                            text: 'Añadir'
                                                        },
                                                        multiple: false
                                                    })
                                                    mediaUploader.on('select', function () {
                                                        attachment = mediaUploader.state().get('selection').first().toJSON();
                                                        let imageURL = document.querySelector('#imageURL');
                                                        imageURL.value = attachment['url'];
                                                    });
                                                    mediaUploader.open();
                                                }
                                            },
                                        ],
                                        onsubmit: function (e) {
                                            let title = '';
                                            if (e.data.noTitle) {
                                                title = '<h2 style="text-align: center; color: white; font-weight: normal;">\n' +
                                                    '       <span style="background-color: black; padding-top: 5px; ' +
                                                    '                    padding-left: 5px; padding-right: 5px;">' +
                                                    '           ACERCA DEL AUTOR' +
                                                    '       </span>\n' +
                                                    '    </h2>\n'
                                            }
                                            editor.insertContent(
                                                '' + title +
                                                '<div class="row_ mt20 mb20">' +
                                                '   <div class="col_-xxl-12 col_-xl-12 col_-md-12 col_-sm-12 col_xs-12 text-center">' +
                                                '       <figure class="wp-caption aligncenter" style="width: 200px;">' +
                                                '           <a href="' + e.data.imageURL + '">' +
                                                '               <img class="wp-image size-full" title="' + e.data.authorName + '" alt="' + e.data.authorName + '" src="' + e.data.imageURL + '" alt="' + e.data.authorName + '" />' +
                                                '           </a>' +
                                                '           <div class="wp-caption-text">' + e.data.authorName + '</div>' +
                                                '       </figure>' +
                                                '   </div>' +
                                                '</div>' +
                                                '<strong>' + e.data.authorName + '</strong> Sed ut perspiciatis unde omnis ' +
                                                'iste natus error sit voluptatem accusantium doloremque laudantium, totam ' +
                                                'rem aperiam, eaque ipsa quae ab illo inventore veritatis et quasi ' +
                                                'architecto beatae vitae dicta sunt explicabo. Nemo enim ipsam voluptatem ' +
                                                'quia voluptas sit aspernatur aut odit aut fugit, sed quia consequuntur ' +
                                                'magni dolores eos qui ratione voluptatem sequi nesciunt. Neque porro ' +
                                                'quisquam est, qui dolorem ipsum quia dolor sit amet, consectetur, ' +
                                                'adipisci velit, sed quia non numquam eius modi tempora incidunt ut ' +
                                                'labore et dolore magnam aliquam quaerat voluptatem.' +
                                                '<hr>' +
                                                '<br>');
                                        },

                                    });
                                }
                            },
                            {
                                text: 'YouTube | Libros publicados',
                                icon: ' be-ico_multimedia_books',
                                onclick: function () {
                                    editor.insertContent('<h2 style="text-align: center; color: white; font-weight: normal;">\n' +
                                        '       <span style="background-color: black; padding-top: 5px; ' +
                                        '                    padding-left: 5px; padding-right: 5px;">' +
                                        '           LIBROS DEL AUTOR' +
                                        '       </span>\n' +
                                        '    </h2>\n' +
                                        '<strong>Autor</strong> ha publicado varios libros ipsam voluptatem quia ' +
                                        'voluptas sit aspernatur aut odit aut fugit, sed quia consequuntur magni ' +
                                        'dolores eos qui ratione voluptatem: \n' +
                                        '<ul>\n' +
                                        '   <li>Ipsum is simply dummy text</li>\n' +
                                        '   <li>Ipsum is simply dummy text</li>\n' +
                                        '   <li>Ipsum is simply dummy text</li>\n' +
                                        '   <li>Ipsum is simply dummy text</li>\n' +
                                        '   <li>Ipsum is simply dummy text</li>\n' +
                                        '</ul>\n' +
                                        '<hr/>\n' +
                                        '<br>');
                                }
                            },
                            {
                                text: 'YouTube | Premios o galardones',
                                icon: ' be-ico_multimedia_gifts',
                                onclick: function () {
                                    editor.insertContent('<h2 style="text-align: center; color: white; font-weight: normal;">\n' +
                                        '       <span style="background-color: black; padding-top: 5px; ' +
                                        '                    padding-left: 5px; padding-right: 5px;">' +
                                        '           PREMIOS O GALARDONES' +
                                        '       </span>\n' +
                                        '    </h2>\n' +
                                        '<strong>Autor</strong> ha publicado varios libros ipsam voluptatem quia ' +
                                        'voluptas sit aspernatur aut odit aut fugit, sed quia consequuntur magni ' +
                                        'dolores eos qui ratione voluptatem: \n' +
                                        '<ul>\n' +
                                        '   <li>Ipsum is simply dummy text</li>\n' +
                                        '   <li>Ipsum is simply dummy text</li>\n' +
                                        '   <li>Ipsum is simply dummy text</li>\n' +
                                        '   <li>Ipsum is simply dummy text</li>\n' +
                                        '   <li>Ipsum is simply dummy text</li>\n' +
                                        '</ul>\n' +
                                        '<hr/>\n' +
                                        '<br>');
                                }
                            },
                            {
                                text: 'YouTube | Contacto y redes sociales',
                                icon: ' be-ico_multimedia_social',
                                onclick: function () {
                                    editor.windowManager.open({
                                        title: 'Nombre del autor',
                                        body: [
                                            {
                                                type: 'label',
                                                name: 'youtubeName1_',
                                                id: 'youtubeName1_',
                                                html: '<div id="mceu_232-body" class="mce-container-body mce-abs-layout" style="width: 444px; height: 32px;">' +
                                                    '<label id="youtubeName1-l" class="mce-widget mce-label mce-abs-layout-item mce-first" ' +
                                                    'for="youtubeName1" style="line-height: 19px;left: 0;top: 6px;width: 100px;height: 19px;">YouTube</label>' +
                                                    '<input id="youtubeName1" placeholder="@nombreDelCanal" class="mce-textbox mce-abs-layout-item mce-last" ' +
                                                    'style="left: 100px;top: 2px;width: 125px;height: 24px;">\n' +
                                                    '<input id="youtubeURL1" placeholder="https://youtube.com" class="mce-textbox mce-abs-layout-item mce-last" ' +
                                                    'style="left: 240px;top: 2px;width: 194px;height: 24px;" ></div>'
                                            },
                                            {
                                                type: 'label',
                                                name: 'youtubeName2_',
                                                id: 'youtubeName2_',
                                                html: '<div id="mceu_232-body" class="mce-container-body mce-abs-layout" style="width: 444px; height: 32px;">' +
                                                    '<label id="youtubeName2-l" class="mce-widget mce-label mce-abs-layout-item mce-first" ' +
                                                    'for="youtubeName2" style="line-height: 19px;left: 0;top: 6px;width: 100px;height: 19px;">YouTube</label>' +
                                                    '<input id="youtubeName2" placeholder="@nombreDelCanal" class="mce-textbox mce-abs-layout-item mce-last" ' +
                                                    'style="left: 100px;top: 2px;width: 125px;height: 24px;">\n' +
                                                    '<input id="youtubeURL2" placeholder="https://youtube.com" class="mce-textbox mce-abs-layout-item mce-last" ' +
                                                    'style="left: 240px;top: 2px;width: 194px;height: 24px;" ></div>'
                                            },

                                            {
                                                type: 'label',
                                                name: 'spotify_',
                                                id: 'spotify_',
                                                html: '<div id="mceu_232-body" class="mce-container-body mce-abs-layout" style="width: 444px; height: 32px;">' +
                                                    '<label id="spotifyName-l" class="mce-widget mce-label mce-abs-layout-item mce-first" ' +
                                                    'for="spotifyName" style="line-height: 19px;left: 0;top: 6px;width: 100px;height: 19px;">Spotify</label>' +
                                                    '<input id="spotifyName" placeholder="@Spotify" class="mce-textbox mce-abs-layout-item mce-last" ' +
                                                    'style="left: 100px;top: 2px;width: 125px;height: 24px;">\n' +
                                                    '<input id="spotifyURL" placeholder="https://spotify.com" class="mce-textbox mce-abs-layout-item mce-last" ' +
                                                    'style="left: 240px;top: 2px;width: 194px;height: 24px;" ></div>'
                                            },
                                            {
                                                type: 'label',
                                                name: 'apple_',
                                                id: 'apple_',
                                                html: '<div id="mceu_232-body" class="mce-container-body mce-abs-layout" style="width: 444px; height: 32px;">' +
                                                    '<label id="appleName-l" class="mce-widget mce-label mce-abs-layout-item mce-first" ' +
                                                    'for="appleName" style="line-height: 19px;left: 0;top: 6px;width: 100px;height: 19px;">Apple</label>' +
                                                    '<input id="appleName" placeholder="@apple" class="mce-textbox mce-abs-layout-item mce-last" ' +
                                                    'style="left: 100px;top: 2px;width: 125px;height: 24px;">\n' +
                                                    '<input id="appleURL" placeholder="https://apple.com" class="mce-textbox mce-abs-layout-item mce-last" ' +
                                                    'style="left: 240px;top: 2px;width: 194px;height: 24px;" ></div>'
                                            },
                                            {
                                                type: 'label',
                                                name: 'facebook_',
                                                id: 'facebook_',
                                                html: '<div id="mceu_232-body" class="mce-container-body mce-abs-layout" style="width: 444px; height: 32px;">' +
                                                    '<label id="facebookName-l" class="mce-widget mce-label mce-abs-layout-item mce-first" ' +
                                                    'for="facebookName" style="line-height: 19px;left: 0;top: 6px;width: 100px;height: 19px;">Facebook</label>' +
                                                    '<input id="facebookName" placeholder="@facebook" class="mce-textbox mce-abs-layout-item mce-last" ' +
                                                    'style="left: 100px;top: 2px;width: 125px;height: 24px;">\n' +
                                                    '<input id="facebookURL" placeholder="https://facebook.com" class="mce-textbox mce-abs-layout-item mce-last" ' +
                                                    'style="left: 240px;top: 2px;width: 194px;height: 24px;" ></div>'
                                            },

                                            {
                                                type: 'label',
                                                name: 'x_',
                                                id: 'x_',
                                                html: '<div id="mceu_232-body" class="mce-container-body mce-abs-layout" style="width: 444px; height: 32px;">' +
                                                    '<label id="xName-l" class="mce-widget mce-label mce-abs-layout-item mce-first" ' +
                                                    'for="xName" style="line-height: 19px;left: 0;top: 6px;width: 100px;height: 19px;">X</label>' +
                                                    '<input id="xName" placeholder="@x" class="mce-textbox mce-abs-layout-item mce-last" ' +
                                                    'style="left: 100px;top: 2px;width: 125px;height: 24px;">\n' +
                                                    '<input id="xURL" placeholder="https://x.com" class="mce-textbox mce-abs-layout-item mce-last" ' +
                                                    'style="left: 240px;top: 2px;width: 194px;height: 24px;" ></div>'
                                            },
                                            {
                                                type: 'label',
                                                name: 'instagram_',
                                                id: 'instagram_',
                                                html: '<div id="mceu_232-body" class="mce-container-body mce-abs-layout" style="width: 444px; height: 32px;">' +
                                                    '<label id="instagramName-l" class="mce-widget mce-label mce-abs-layout-item mce-first" ' +
                                                    'for="instagramName" style="line-height: 19px;left: 0;top: 6px;width: 100px;height: 19px;">Instagram</label>' +
                                                    '<input id="instagramName" placeholder="@instagram" class="mce-textbox mce-abs-layout-item mce-last" ' +
                                                    'style="left: 100px;top: 2px;width: 125px;height: 24px;">\n' +
                                                    '<input id="instagramURL" placeholder="https://instagram.com" class="mce-textbox mce-abs-layout-item mce-last" ' +
                                                    'style="left: 240px;top: 2px;width: 194px;height: 24px;" ></div>'
                                            },

                                            {
                                                type: 'label',
                                                name: 'tiktok_',
                                                id: 'tiktok_',
                                                html: '<div id="mceu_232-body" class="mce-container-body mce-abs-layout" style="width: 444px; height: 32px;">' +
                                                    '<label id="tiktokName-l" class="mce-widget mce-label mce-abs-layout-item mce-first" ' +
                                                    'for="tiktokName" style="line-height: 19px;left: 0;top: 6px;width: 100px;height: 19px;">TikTok</label>' +
                                                    '<input id="tiktokName" placeholder="@tiktok" class="mce-textbox mce-abs-layout-item mce-last" ' +
                                                    'style="left: 100px;top: 2px;width: 125px;height: 24px;">\n' +
                                                    '<input id="tiktokURL" placeholder="https://tiktok.com" class="mce-textbox mce-abs-layout-item mce-last" ' +
                                                    'style="left: 240px;top: 2px;width: 194px;height: 24px;" ></div>'
                                            },
                                            {
                                                type: 'label',
                                                name: 'threads_',
                                                id: 'threads_',
                                                html: '<div id="mceu_232-body" class="mce-container-body mce-abs-layout" style="width: 444px; height: 32px;">' +
                                                    '<label id="threadsName-l" class="mce-widget mce-label mce-abs-layout-item mce-first" ' +
                                                    'for="threadsName" style="line-height: 19px;left: 0;top: 6px;width: 100px;height: 19px;">Threads</label>' +
                                                    '<input id="threadsName" placeholder="@threads" class="mce-textbox mce-abs-layout-item mce-last" ' +
                                                    'style="left: 100px;top: 2px;width: 125px;height: 24px;">\n' +
                                                    '<input id="threadsURL" placeholder="https://threads.com" class="mce-textbox mce-abs-layout-item mce-last" ' +
                                                    'style="left: 240px;top: 2px;width: 194px;height: 24px;" ></div>'
                                            },
                                            {
                                                type: 'label',
                                                name: 'patreon_',
                                                id: 'patreon_',
                                                html: '<div id="mceu_232-body" class="mce-container-body mce-abs-layout" style="width: 444px; height: 32px;">' +
                                                    '<label id="patreonName-l" class="mce-widget mce-label mce-abs-layout-item mce-first" ' +
                                                    'for="patreonName" style="line-height: 19px;left: 0;top: 6px;width: 100px;height: 19px;">Patreon</label>' +
                                                    '<input id="patreonName" placeholder="@patreon" class="mce-textbox mce-abs-layout-item mce-last" ' +
                                                    'style="left: 100px;top: 2px;width: 125px;height: 24px;">\n' +
                                                    '<input id="patreonURL" placeholder="https://patreon.com" class="mce-textbox mce-abs-layout-item mce-last" ' +
                                                    'style="left: 240px;top: 2px;width: 194px;height: 24px;" ></div>'
                                            },
                                            {
                                                type: 'label',
                                                name: 'web_',
                                                id: 'web_',
                                                html: '<div id="mceu_232-body" class="mce-container-body mce-abs-layout" style="width: 444px; height: 32px;">' +
                                                    '<label id="webName-l" class="mce-widget mce-label mce-abs-layout-item mce-first" ' +
                                                    'for="webName" style="line-height: 19px;left: 0;top: 6px;width: 100px;height: 19px;">Web</label>' +
                                                    '<input id="webName" placeholder="web.com" class="mce-textbox mce-abs-layout-item mce-last" ' +
                                                    'style="left: 100px;top: 2px;width: 125px;height: 24px;">\n' +
                                                    '<input id="webURL" placeholder="https://web.com" class="mce-textbox mce-abs-layout-item mce-last" ' +
                                                    'style="left: 240px;top: 2px;width: 194px;height: 24px;" ></div>'
                                            },
                                            {
                                                type: 'label',
                                                name: 'mail_',
                                                id: 'mail_',
                                                html: '<div id="mceu_232-body" class="mce-container-body mce-abs-layout" style="width: 444px; height: 32px;">' +
                                                    '<label id="mailName-l" class="mce-widget mce-label mce-abs-layout-item mce-first" ' +
                                                    'for="mailName" style="line-height: 19px;left: 0;top: 6px;width: 100px;height: 19px;">Correo</label>' +
                                                    '<input id="mailName" placeholder="correo@mail.com" class="mce-textbox mce-abs-layout-item mce-last" ' +
                                                    'style="left: 100px;top: 2px;width: 125px;height: 24px;">\n' +
                                                    '<input id="mailURL" placeholder="correo@mail.com" class="mce-textbox mce-abs-layout-item mce-last" ' +
                                                    'style="left: 240px;top: 2px;width: 194px;height: 24px;" ></div>'
                                            },
                                        ],
                                        onsubmit: function (e) {
                                            let htmlList = '';

                                            let youtubeName1 = document.getElementById('youtubeName1');
                                            let youtubeURL1 = document.getElementById('youtubeURL1');
                                            if (youtubeName1.value !== '' || youtubeURL1.value !== '') {
                                                htmlList += '<li><i class="fa-brands fa-youtube"></i> <a href="' + youtubeURL1.value + '">' + youtubeName1.value + '</a></li>\n';
                                            }

                                            let youtubeName2 = document.getElementById('youtubeName2');
                                            let youtubeURL2 = document.getElementById('youtubeURL2');
                                            if (youtubeName2.value !== '' || youtubeURL2.value !== '') {
                                                htmlList += '<li><i class="fa-brands fa-youtube"></i> <a href="' + youtubeURL2.value + '">' + youtubeName2.value + '</a></li>\n';
                                            }

                                            let spotifyName = document.getElementById('spotifyName');
                                            let spotifyURL = document.getElementById('spotifyURL');
                                            if (spotifyName.value !== '' || spotifyURL.value !== '') {
                                                htmlList += '<li><i class="fa-brands fa-spotify"></i> <a href="' + spotifyURL.value + '">' + spotifyName.value + '</a></li>\n';
                                            }

                                            let appleName = document.getElementById('appleName');
                                            let appleURL = document.getElementById('appleURL');
                                            if (appleName.value !== '' || appleURL.value !== '') {
                                                htmlList += '<li><i class="fa-solid fa-podcast"></i> <a href="' + appleURL.value + '">' + appleName.value + '</a></li>\n';
                                            }

                                            let facebookName = document.getElementById('facebookName');
                                            let facebookURL = document.getElementById('facebookURL');
                                            if (facebookName.value !== '' || facebookURL.value !== '') {
                                                htmlList += '<li><i class="fa-brands fa-facebook"></i> <a href="' + facebookURL.value + '">' + facebookName.value + '</a></li>\n';
                                            }

                                            let xName = document.getElementById('xName');
                                            let xURL = document.getElementById('xURL');
                                            if (xName.value !== '' || xURL.value !== '') {
                                                htmlList += '<li><i class="fa-brands fa-x-twitter"></i> <a href="' + xURL.value + '">' + xName.value + '</a></li>\n';
                                            }

                                            let instagramName = document.getElementById('instagramName');
                                            let instagramURL = document.getElementById('instagramURL');
                                            if (instagramName.value !== '' || instagramURL.value !== '') {
                                                htmlList += '<li><i class="fa-brands fa-instagram"></i> <a href="' + instagramURL.value + '">' + instagramName.value + '</a></li>\n';
                                            }

                                            let tiktokName = document.getElementById('tiktokName');
                                            let tiktokURL = document.getElementById('tiktokURL');
                                            if (tiktokName.value !== '' || tiktokURL.value !== '') {
                                                htmlList += '<li><i class="fa-brands fa-tiktok"></i> <a href="' + tiktokURL.value + '">' + tiktokName.value + '</a></li>\n';
                                            }

                                            let threadsName = document.getElementById('threadsName');
                                            let threadsURL = document.getElementById('threadsURL');
                                            if (threadsName.value !== '' || threadsURL.value !== '') {
                                                htmlList += '<li><i class="fa-brands fa-threads"></i> <a href="' + threadsURL.value + '">' + threadsName.value + '</a></li>\n';
                                            }

                                            let patreonName = document.getElementById('patreonName');
                                            let patreonURL = document.getElementById('patreonURL');
                                            if (patreonName.value !== '' || patreonURL.value !== '') {
                                                htmlList += '<li><i class="fa-brands fa-patreon"></i> <a href="' + patreonURL.value + '">' + patreonName.value + '</a></li>\n';
                                            }

                                            let webName = document.getElementById('webName');
                                            let webURL = document.getElementById('webURL');
                                            if (webName.value !== '' || webURL.value !== '') {
                                                htmlList += '<li><i class="fa-solid fa-globe"></i> <a href="' + webURL.value + '">' + webName.value + '</a></li>\n';
                                            }

                                            let mailName = document.getElementById('mailName');
                                            let mailURL = document.getElementById('mailURL');
                                            if (mailName.value !== '' || mailURL.value !== '') {
                                                htmlList += '<li><i class="fa-solid fa-envelope-open"></i> <a href="mailto:' + mailURL.value + '">' + mailName.value + '</a></li>\n';
                                            }

                                            editor.insertContent('<h2 style="text-align: center; color: white; font-weight: normal;">\n' +
                                                '       <span style="background-color: black; padding-top: 5px; ' +
                                                '                    padding-left: 5px; padding-right: 5px;">' +
                                                '           CONTACTO Y REDES SOCIALES' +
                                                '       </span>\n' +
                                                '    </h2>\n' +
                                                '<ul>\n' +
                                                htmlList +
                                                '</ul>\n' +
                                                '<hr />' +
                                                '<br>');
                                        },
                                    });
                                }
                            },
                            {
                                text: 'YouTube | Ficha técnica',
                                icon: ' be-ico_multimedia_tech_spe',
                                onclick: function () {
                                    editor.windowManager.open({
                                        title: 'YouTube / Ficha técnica',
                                        body: [
                                            {
                                                type: 'textbox',
                                                name: 'country',
                                                id: 'country',
                                                placeholder: 'México, España, Estados Unidos...',
                                                label: 'País',
                                                value: '',
                                            },
                                            {
                                                type: 'label',
                                                html:
                                                    '       <label for="topic" style="margin-right: 41px;">Temática</label>' +
                                                    '           <select id="topic" ' +
                                                    '                   title="Selecciona un estilo" ' +
                                                    '                   name="topic" ' +
                                                    '                   style=" border: 1px solid #dcdcde;\n' +
                                                    '                           border-radius: 0;\n' +
                                                    '                           box-shadow: inset 0 1px 2px rgba(0, 0, 0, .07);\n' +
                                                    '                           padding: 0 123px 0 4px;\n' +
                                                    '                           margin-left: 5px;\n' +
                                                    '                           min-height: 30px;\n' +
                                                    '                           line-height: 1.714286;\n' +
                                                    '                           margin-bottom: 17px;\n' +
                                                    '                           width: 131px;\n' +
                                                    '                           -webkit-appearance: none;\n' +
                                                    '                           background: #fff url(data:image/svg+xml;charset=US-ASCII,%3Csvg%20width%3D%2220%22%20height%3D%2220%22%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%3E%3Cpath%20d%3D%22M5%206l5%205%205-5%202%201-7%207-7-7%202-1z%22%20fill%3D%22%23555%22%2F%3E%3C%2Fsvg%3E) no-repeat right 5px top 55%;\n' +
                                                    '                           background-size: 16px 16px;\n' +
                                                    '                           cursor: pointer;\n' +
                                                    '                           vertical-align: middle;">' +
                                                    '               <option selected value="Enigmas y misterios">Enigmas y misterios</option>' +
                                                    '               <option value="Paranormal">Paranormal</option>' +
                                                    '               <option value="Realtos">Realtos</option>' +
                                                    '               <option value="Historia">Historia</option>' +
                                                    '               <option value="Crímenes">Crímenes</option>' +
                                                    '               <option value="Ciencia">Ciencia</option>' +
                                                    '               <option value="Política">Política</option>' +
                                                    '               <option value="Economía">Economía</option>' +
                                                    '               <option value="Geopolítica">Geopolítica</option>' +
                                                    '               <option value="Documentales">Documentales</option>' +
                                                    '               <option value="Documental">Documental</option>' +
                                                    '               <option value="Historias">Historias</option>' +
                                                    '               <option value="Misterios religosos">Misterios religosos</option>' +
                                                    '               <option value="Política">Política</option>' +
                                                    '               <option value="otro">Otro</option>' +
                                                    '           </select>',
                                            },
                                            {
                                                type: 'textbox',
                                                name: 'writer',
                                                id: 'writer',
                                                placeholder: 'Autor',
                                                label: 'Autor/es',
                                                value: '',
                                            },
                                            {
                                                type: 'textbox',
                                                name: 'frequency',
                                                id: 'frequency',
                                                placeholder: 'Diario, semanal, mensual',
                                                label: 'Frecuencia',
                                                value: '',
                                            },
                                            {
                                                type: 'textbox',
                                                name: 'duration',
                                                id: 'duration',
                                                placeholder: '## min.',
                                                label: 'Duración',
                                                value: '',
                                            },
                                            {
                                                type: 'textbox',
                                                name: 'foundation',
                                                id: 'foundation',
                                                placeholder: '# de mes de ####',
                                                label: 'Fundación',
                                                value: '',
                                            },

                                            {
                                                type: 'textbox',
                                                name: 'subscribers',
                                                id: 'subscribers',
                                                placeholder: '#### k, M',
                                                label: 'Suscriptores',
                                                value: '',
                                            },
                                            {
                                                type: 'textbox',
                                                name: 'videos',
                                                id: 'videos',
                                                placeholder: '####',
                                                label: 'Videos',
                                                value: '',
                                            },
                                            {
                                                type: 'textbox',
                                                name: 'views',
                                                id: 'views',
                                                placeholder: '####',
                                                label: 'Visitas',
                                                value: '',
                                            },
                                        ],
                                        onsubmit: function (e) {

                                            let country = '';
                                            let writer = '';
                                            let frequency = '';
                                            let duration = '';
                                            let foundation = '';
                                            let subscribers = '';
                                            let videos = '';
                                            let views = '';

                                            let topic = document.getElementById('topic');

                                            if (e.data.country !== '') {
                                                country += e.data.country;
                                            } else {
                                                country += 'Lorem';
                                            }

                                            if (e.data.writer !== '') {
                                                writer += e.data.writer;
                                            } else {
                                                writer += 'Lorem';
                                            }

                                            if (e.data.frequency !== '') {
                                                frequency += e.data.frequency;
                                            } else {
                                                frequency += 'Lorem';
                                            }

                                            if (e.data.duration !== '') {
                                                duration += e.data.duration;
                                            } else {
                                                duration += 'Lorem';
                                            }

                                            if (e.data.foundation !== '') {
                                                foundation += e.data.foundation;
                                            } else {
                                                foundation += 'Lorem';
                                            }

                                            if (e.data.subscribers !== '') {
                                                subscribers += e.data.subscribers;
                                            } else {
                                                subscribers += 'Lorem';
                                            }

                                            if (e.data.videos !== '') {
                                                videos += e.data.videos;
                                            } else {
                                                videos += 'Lorem';
                                            }

                                            if (e.data.views !== '') {
                                                views += e.data.views;
                                            } else {
                                                views += 'Lorem';
                                            }

                                            editor.insertContent('' +
                                                '<table style="font-size: 1.20em;">\n' +
                                                '   <tbody>\n' +
                                                '       <colgroup>\n' +
                                                '           <col style="width: 25%;">\n' +
                                                '           <col style="width: 75%;">\n' +
                                                '        </colgroup>' +
                                                '       <tr style="background: #2d2d2d !important; color: #ffffff;">\n' +
                                                '           <td style=" background: #2d2d2d !important; font-weight: normal; color: #ffffff; text-shadow: #2d2d2d 0 0 0;\n' +
                                                '                   text-align: center;" colspan="2">FICHA TÉCNICA</td>\n' +
                                                '       </tr>\n' +
                                                '       <tr>\n' +
                                                '           <td style="font-size: 14px; background: #474747 !important;text-align: left;text-transform: uppercase;color: #ffffff;text-shadow: 2px 2px 0 black;">PAÍS</td>\n' +
                                                '           <td style="font-size: 14px; background: #ffffff !important;text-align: left;color: #000000;text-shadow: 0 0 0 black; text-transform: uppercase;">' + country + '</td>\n' +
                                                '       </tr>\n' +
                                                '       <tr>\n' +
                                                '           <td style="font-size: 14px; background: #474747 !important;text-align: left;color: #ffffff;text-shadow: 2px 2px 0 black;">PLATAFORMA</td>\n' +
                                                '           <td style="font-size: 14px; background: #ffffff !important;text-align: left;color: #000000;text-shadow: 0 0 0 black; text-transform: uppercase;">YOUTUBE</td>\n' +
                                                '       </tr>\n' +
                                                '       <tr>\n' +
                                                '           <td style="font-size: 14px; background: #474747 !important;text-align: left;color: #ffffff;text-shadow: 2px 2px 0 black;">TEMÁTICA</td>\n' +
                                                '           <td style="font-size: 14px; background: #ffffff !important;text-align: left;color: #000000;text-shadow: 0 0 0 black; text-transform: uppercase;">' + topic.value + '</td>\n' +
                                                '       </tr>\n' +
                                                '       <tr>\n' +
                                                '           <td style="font-size: 14px; background: #474747 !important;text-align: left;color: #ffffff;text-shadow: 2px 2px 0 black;">FORMATO</td>\n' +
                                                '           <td style="font-size: 14px; background: #ffffff !important;text-align: left;color: #000000;text-shadow: 0 0 0 black; text-transform: uppercase;">VODCAST</td>\n' +
                                                '       </tr>\n' +
                                                '       <tr>\n' +
                                                '           <td style="font-size: 14px; background: #474747 !important;text-align: left;color: #ffffff;text-shadow: 2px 2px 0 black;">AUTOR/ES</td>\n' +
                                                '           <td style="font-size: 14px; background: #ffffff !important;text-align: left;color: #000000;text-shadow: 0 0 0 black; text-transform: uppercase;">' + writer + '</td>\n' +
                                                '       </tr>\n' +
                                                '       <tr>\n' +
                                                '           <td style="font-size: 14px; background: #474747 !important;text-align: left;color: #ffffff;text-shadow: 2px 2px 0 black;">FRECUENCIA</td>\n' +
                                                '           <td style="font-size: 14px; background: #ffffff !important;text-align: left;color: #000000;text-shadow: 0 0 0 black; text-transform: uppercase;">' + frequency + '</td>\n' +
                                                '       </tr>\n' +
                                                '       <tr>\n' +
                                                '           <td style="font-size: 14px; background: #474747 !important;text-align: left;color: #ffffff;text-shadow: 2px 2px 0 black;">DURACIÓN</td>\n' +
                                                '           <td style="font-size: 14px; background: #ffffff !important;text-align: left;color: #000000;text-shadow: 0 0 0 black; text-transform: uppercase;">' + duration + '</td>\n' +
                                                '       </tr>\n' +
                                                '       <tr>\n' +
                                                '           <td style="font-size: 14px; background: #474747 !important;text-align: left;color: #ffffff;text-shadow: 2px 2px 0 black;">FUNDACIÓN</td>\n' +
                                                '           <td style="font-size: 14px; background: #ffffff !important;text-align: left;color: #000000;text-shadow: 0 0 0 black; text-transform: uppercase;">' + foundation + '</td>\n' +
                                                '       </tr>\n' +
                                                '       <tr>\n' +
                                                '           <td style="font-size: 14px; background: #474747 !important;text-align: left;color: #ffffff;text-shadow: 2px 2px 0 black;">SUSCRIPTORES</td>\n' +
                                                '           <td style="font-size: 14px; background: #ffffff !important;text-align: left;color: #000000;text-shadow: 0 0 0 black; text-transform: uppercase;">' + subscribers + '</td>\n' +
                                                '       </tr>\n' +
                                                '       <tr>\n' +
                                                '           <td style="font-size: 14px; background: #474747 !important;text-align: left;color: #ffffff;text-shadow: 2px 2px 0 black;">VIDEOS</td>\n' +
                                                '           <td style="font-size: 14px; background: #ffffff !important;text-align: left;color: #000000;text-shadow: 0 0 0 black; text-transform: uppercase;">' + videos + ' videos</td>\n' +
                                                '       </tr>\n' +
                                                '       <tr>\n' +
                                                '           <td style="font-size: 14px; background: #474747 !important;text-align: left;color: #ffffff;text-shadow: 2px 2px 0 black;">VISITAS</td>\n' +
                                                '           <td style="font-size: 14px; background: #ffffff !important;text-align: left;color: #000000;text-shadow: 0 0 0 black; text-transform: uppercase;">' + views + ' vistas</td>\n' +
                                                '       </tr>\n' +
                                                '   </tbody>\n' +
                                                '</table>');
                                        },
                                    });
                                }
                            },
                            {
                                text: 'Actualización',
                                icon: ' be-ico_finals_update',
                                onclick: function () {
                                    const today = new Date();
                                    const date = String(today.getDate()).padStart(2, '0') + '/' +
                                        String(today.getMonth() + 1).padStart(2, '0') + '/' +
                                        today.getFullYear();
                                    editor.insertContent('' +
                                        '<p style="text-align: right;' +
                                        '          margin-top: -5px !important;\n' +
                                        '          margin-bottom: 7px !important;' +
                                        '          color: white;' +
                                        '          font-size: 15px;">' +
                                        '   <span style="background: black;\n' +
                                        '                padding-top: 5px !important;\n' +
                                        '                padding-left: 5px !important;\n' +
                                        '                padding-right: 5px !important;">' +
                                        '       ÚLTIMA ACTUALIZACIÓN ' + date +
                                        '   </span>' +
                                        '</p>');
                                }
                            },
                        ]
                },
                {
                    text: 'Blog',
                    icon: ' be-ico_blog',
                    menu:
                        [
                            {
                                text: 'Tabla de contenido',
                                icon: ' be-ico_blog_table_content',
                                onclick: function () {
                                    editor.insertContent('' +
                                        '[ez-toc]\n' +
                                        '<br><br>');
                                }
                            },
                            {
                                text: 'Nota inicial',
                                icon: ' be-ico_blog_note',
                                onclick: function () {
                                    editor.insertContent('' +
                                        '<hr />\n' +
                                        '<p style="text-align: center;">' +
                                        '   <strong>NOTA: ESTA PUBLICACIÓN ES UN EXTRACTO DE <em>NOMBRE DE LA REFERENCIA</em> (VER REFERENCIAS)</strong>' +
                                        '</p>' +
                                        '<br>');
                                }
                            },
                            {
                                text: 'Conclusiones del autor',
                                icon: ' be-ico_blog_conclusions',
                                onclick: function () {
                                    editor.insertContent('' +
                                        '<hr>' +
                                        '<h2 style="text-align: center; color: white; font-weight: normal;">\n' +
                                        '   <span style="background-color: black; padding-top: 5px; padding-left: 5px; padding-right: 5px;">' +
                                        '       CONCLUSIONES DEL AUTOR' +
                                        '   </span>\n' +
                                        '</h2>\n' +
                                        'Sed ut perspiciatis unde omnis iste natus error sit voluptatem accusantium  ' +
                                        'voluptas sit aspernatur aut odit aut fugit, sed quia consequuntur magni ' +
                                        'dolores eos qui ratione voluptatem...\n' +
                                        '<br>');
                                }
                            },
                            {
                                text: 'Referencias',
                                icon: ' be-ico_blog_references',
                                onclick: function () {
                                    editor.insertContent('' +
                                        '<hr>' +
                                        '<h2 style="text-align: center; color: white; font-weight: normal;">\n' +
                                        '   <span style="background-color: black; padding-top: 5px;padding-left: 5px; padding-right: 5px;">' +
                                        '       REFERENCIAS' +
                                        '   </span>\n' +
                                        '</h2>\n' +
                                        '<ul>\n' +
                                        '   <li><strong>[WIKIPEDIA] = </strong>TÍTULO. En Wikipedia. Recuperado el DÍA de MES de AÑO de URL</li>\n' +
                                        '   <li><strong>[LIBRO] = </strong>APELLIDO DEL AUTOR, NOMBRE DEL AUTOR, (AÑO), TÍTULO DEL LIBRO, <em>CAPÍTULO/TEMA</em>, PÁGS. (##-##), CIUDAD, PAÍS, EDITORIAL.</li>\n' +
                                        '   <li><strong>[PODCAST] =</strong> APELLIDO DEL AUTOR, NOMBRE DEL AUTOR (AÑO, DÍA de MES), TÍTULO DEL PROGRAMA [Audio podcast]. Recuperado de URL</li>\n' +
                                        '   <li><strong>[REVISTA DIGITAL] =</strong> APELLIDO AUTOR, NOMBRE DEL AUTOR (AÑO, DÍA de MES), TÍTULO DEL ARTÍCULO. <em>NOMBRE DE LA REVISTA, (VOLUMEN)</em>, p. #PÁGINA/S.</li>\n' +
                                        '   <li><strong>[REVISTA] =</strong> NOMBRE DE LA REVISTA, (FECHA). TÍTULO DEL ARTÍCULO. <em>TÍTULO DE REVISTA</em>, (AÑO:NÚM.), p. #PÁGINA/S.</li>\n' +
                                        '</ul>' +
                                        '<br>');
                                }
                            },
                            {
                                text: 'Actualización',
                                icon: ' be-ico_finals_update',
                                onclick: function () {
                                    const today = new Date();
                                    const date = String(today.getDate()).padStart(2, '0') + '/' +
                                        String(today.getMonth() + 1).padStart(2, '0') + '/' +
                                        today.getFullYear();
                                    editor.insertContent('' +
                                        '<p style="text-align: right;' +
                                        '          margin-top: -5px !important;\n' +
                                        '          margin-bottom: 7px !important;' +
                                        '          color: white;' +
                                        '          font-size: 15px;">' +
                                        '   <span style="background: black;\n' +
                                        '                padding-top: 5px !important;\n' +
                                        '                padding-left: 5px !important;\n' +
                                        '                padding-right: 5px !important;">' +
                                        '       ÚLTIMA ACTUALIZACIÓN ' + date +
                                        '   </span>' +
                                        '</p>');
                                }
                            },
                        ]
                },
                {
                    text: 'Cuento',
                    icon: ' be-ico_stories',
                    menu:
                        [
                            {
                                text: 'Creditos',
                                icon: ' be-ico_stories_credits',
                                onclick: function () {
                                    const today = new Date();
                                    const date = String(today.getDate()).padStart(2, '0') + '-' +
                                        String(today.getMonth() + 1).padStart(2, '0') + '-' +
                                        today.getFullYear();
                                    editor.insertContent('' +
                                        '<p style="text-align: right; margin-top: -5px !important; margin-bottom: 7px !important; color: white; font-size: 15px;">' +
                                        '   <span style="background: black; padding-top: 5px !important; padding-left: 5px !important; padding-right: 5px !important;">' +
                                        '       FECHA ' + date + ' / 03:33' +
                                        '       <br>' +
                                        '       ILUSTRACIÓN GENERADA POR IA<br>' +
                                        '       AUTOR G∴ C∴</span>' +
                                        '</p>');
                                }
                            },
                            {
                                text: 'Actualización',
                                icon: ' be-ico_finals_update',
                                onclick: function () {
                                    const today = new Date();
                                    const date = String(today.getDate()).padStart(2, '0') + '/' +
                                        String(today.getMonth() + 1).padStart(2, '0') + '/' +
                                        today.getFullYear();
                                    editor.insertContent('' +
                                        '<p style="text-align: right;' +
                                        '          margin-top: -5px !important;\n' +
                                        '          margin-bottom: 7px !important;' +
                                        '          color: white;' +
                                        '          font-size: 15px;">' +
                                        '   <span style="background: black;\n' +
                                        '                padding-top: 5px !important;\n' +
                                        '                padding-left: 5px !important;\n' +
                                        '                padding-right: 5px !important;">' +
                                        '       ÚLTIMA ACTUALIZACIÓN ' + date +
                                        '   </span>' +
                                        '</p>');
                                }
                            },
                        ]
                },
            ]
        });
    });
})
();