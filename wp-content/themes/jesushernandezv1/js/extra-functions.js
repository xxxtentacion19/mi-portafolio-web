// 1. Detectar si estamos en la raíz del sitio (limpio de /nl/)
function is_homepage() {
    return "/" === window.location.pathname || "/index.htm" === window.location.pathname;
}

// 2. Control del Menú Hamburguesa Móvil
jQuery(document).on("click", ".hamburger", function() {
    jQuery(this).toggleClass("is-active");
    jQuery(".menu-small").toggleClass("open closed");
});

jQuery(document).ready(function($) {
    // 3. Botón Back to Top (Aparce a los 200px de scroll con transición suave)
    $(window).scroll(function() {
        if ($(this).scrollTop() < 200) {
            $(".back-to-top").stop(true, true).fadeOut(600); // Desvanecimiento sutil al ocultarse
        } else {
            $(".back-to-top").stop(true, true).fadeIn(800);  // Desvanecimiento suave al aparecer
        }
    });

    $(".back-to-top").on("click", function() {
        $("html, body").animate({ scrollTop: 0 }, "slow");
        return false;
    });

    // 4. CONTROL SUAVE Y TRANQUILO PARA TU .MENU-TOP (CORREGIDO)
    if (is_homepage()) {
        $(".menu-top").hide(); // Escondido inicialmente en la Home
    } else {
        $(".menu-top").show(); // Visible en las demás páginas internas
    }

    $(window).scroll(function() {
        var scrollActual = $(this).scrollTop();
        var anchoPantalla = $(window).width();

        if (is_homepage() && anchoPantalla >= 768) {
            // Si el usuario baja del top (más de 50px)
            if (scrollActual >= 50) {
                // SOLO ejecuta la animación si el menú NO se ha mostrado todavía
                if (!$(".menu-top").hasClass("menu-mostrado")) {
                    $(".menu-top").addClass("menu-mostrado").css("display", "flex").hide().fadeIn(800);
                }
            } else {
                // Si regresa al top (menos de 50px), lo desvanece SOLO UNA VEZ
                if ($(".menu-top").hasClass("menu-mostrado")) {
                    $(".menu-top").removeClass("menu-mostrado").fadeOut(600);
                }
            }
        }
        
        // Comportamiento para pantallas móviles en la Home
        if (is_homepage() && anchoPantalla < 768) {
            if (scrollActual >= 50) {
                $(".menu-small").css("background-color", "white");
                $(".menu-small .logo").css("display", "block");
            } else {
                $(".menu-small").css("background-color", "");
                $(".menu-small .logo").css("display", "");
            }
        }
    });

    // 5. Scroll suave para los enlaces del menú con anclas (#)
    $(".menu-item > a, a[href^='#']").click(function() {
        if (location.pathname.replace(/^\//, "") == this.pathname.replace(/^\//, "") && location.hostname == this.hostname) {
            var target = $(this.hash);
            target = target.length ? target : $("[name=" + this.hash.slice(1) + "]");
            if (target.length) {
                $("html, body").animate({
                    scrollTop: target.offset().top - 70 // Espacio para que el menú de arriba no tape el título
                }, 900);
                return false;
            }
        }
    });
});