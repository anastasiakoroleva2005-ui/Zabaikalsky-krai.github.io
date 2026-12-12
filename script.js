
// ==========================================
// ОБЩИЕ НАСТРОЙКИ
// ==========================================

// Замени адрес на свою настоящую почту.
const CONTACT_EMAIL = "YOUR_EMAIL@example.com";


// ==========================================
// ВСПОМОГАТЕЛЬНЫЕ ФУНКЦИИ
// ==========================================

function createRouteCard(route) {

    return `
        <article class="route-card">

            <a href="route.html?route=${encodeURIComponent(route.slug)}">

                <img
                    src="${route.image}"
                    alt="${route.name}"
                    loading="lazy"
                >

            </a>

            <div class="route-card-content">

                <span class="route-tag">${route.tag}</span>

                <h3>
                    <a href="route.html?route=${encodeURIComponent(route.slug)}">
                        ${route.name}
                    </a>
                </h3>

                <p>${route.short}</p>

                <div class="route-card-facts">
                    <span>${route.distance}</span>
                    <span>${route.duration}</span>
                </div>

                <div class="route-card-bottom">

                    <span class="route-price">
                        ${route.price}
                    </span>

                    <a
                        class="text-link"
                        href="route.html?route=${encodeURIComponent(route.slug)}"
                    >
                        Подробнее →
                    </a>

                </div>

            </div>

        </article>
    `;
}


// ==========================================
// ГЛАВНАЯ СТРАНИЦА
// ==========================================

const featuredContainer =
    document.querySelector("#featured-routes");

if (featuredContainer && typeof routesData !== "undefined") {

    featuredContainer.innerHTML =
        routesData.slice(0, 3).map(createRouteCard).join("");

}


// ==========================================
// ФОРМА НА ГЛАВНОЙ
// ==========================================

const bookingRoute = document.querySelector("#booking-route");

if (bookingRoute && typeof routesData !== "undefined") {

    routesData.forEach(route => {

        const option = document.createElement("option");

        option.value = route.name;
        option.textContent = route.name;

        bookingRoute.appendChild(option);

    });

}


// ==========================================
// КАТАЛОГ МАРШРУТОВ
// ==========================================

const allRoutesContainer =
    document.querySelector("#all-routes");

if (allRoutesContainer) {

    const searchInput =
        document.querySelector("#route-search");

    const countElement =
        document.querySelector("#catalog-count");

    const emptyMessage =
        document.querySelector("#empty-message");

    const filterButtons =
        document.querySelectorAll(".filter");

    let activeFilter = "all";

    function renderCatalog() {

        const query =
            searchInput.value.trim().toLowerCase();

        const filtered = routesData.filter(route => {

            const searchableText = [
                route.name,
                route.category,
                route.tag,
                route.short,
                route.description.join(" ")
            ].join(" ").toLowerCase();

            const matchesSearch =
                searchableText.includes(query);

            const matchesFilter =
                activeFilter === "all" ||
                route.category === activeFilter;

            return matchesSearch && matchesFilter;

        });

        allRoutesContainer.innerHTML =
            filtered.map(createRouteCard).join("");

        countElement.textContent =
            "Найдено маршрутов: " + filtered.length;

        emptyMessage.hidden = filtered.length !== 0;

    }

    searchInput.addEventListener("input", renderCatalog);

    filterButtons.forEach(button => {

        button.addEventListener("click", () => {

            filterButtons.forEach(item =>
                item.classList.remove("active")
            );

            button.classList.add("active");

            activeFilter = button.dataset.filter;

            renderCatalog();

        });

    });

    renderCatalog();

}


// ==========================================
// СТРАНИЦА ОТДЕЛЬНОГО МАРШРУТА
// ==========================================

const routeTitle =
    document.querySelector("#route-title");

if (routeTitle) {

    const params = new URLSearchParams(window.location.search);

    const slug = params.get("route");

    const route = routesData.find(item =>
        item.slug === slug
    );

    if (!route) {

        document.querySelector("main").innerHTML = `
            <section class="section container">
                <h1>Маршрут не найден</h1>
                <p>Проверьте ссылку или выберите другой маршрут.</p>
                <a href="routes.html" class="btn">
                    Вернуться к маршрутам
                </a>
            </section>
        `;

    } else {

        document.title = route.name + " — Забайкалье";

        document.querySelector("#breadcrumb-title").textContent =
            route.name;

        document.querySelector("#route-title").textContent =
            route.name;

        document.querySelector("#route-category").textContent =
            route.tag;

        document.querySelector("#route-intro").textContent =
            route.intro;

        document.querySelector("#route-image").src =
            route.image;

        document.querySelector("#route-distance").textContent =
            route.distance;

        document.querySelector("#route-duration").textContent =
            route.duration;

        document.querySelector("#route-season").textContent =
            route.season;

        document.querySelector("#route-price").textContent =
            route.price;


        // Описание

        const description =
            document.querySelector("#route-description");

        description.innerHTML = "";

        route.description.forEach(paragraph => {

            const p = document.createElement("p");

            p.textContent = paragraph;

            description.appendChild(p);

        });


        // Подготовка

        const preparation =
            document.querySelector("#route-preparation");

        preparation.innerHTML = "";

        route.preparation.forEach(item => {

            const li = document.createElement("li");

            li.textContent = item;

            preparation.appendChild(li);

        });


        // Расписание

        document.querySelector("#route-schedule").textContent =
            route.schedule;

        const official =
            document.querySelector("#route-official");

        official.href = route.official;


        // Карта

        const map =
            document.querySelector("#route-map");

        map.src =
            "https://www.google.com/maps?q=" +
            route.latitude + "," + route.longitude +
            "&output=embed";

        document.querySelector("#route-map-link").href =
            route.mapLink;


        // Галерея

        const gallery =
            document.querySelector("#route-gallery");

        gallery.innerHTML = route.gallery.map((image, index) => `
            <a href="${image}" target="_blank" rel="noopener">
                <img
                    src="${image}"
                    alt="${route.name} — фотография ${index + 1}"
                    loading="lazy"
                >
            </a>
        `).join("");


        // Название выбранного маршрута в форме

        const selectedRoute =
            document.querySelector("#selected-route");

        if (selectedRoute) {
            selectedRoute.value = route.name;
        }

    }

}


// ==========================================
// ОТПРАВКА ЗАЯВОК ЧЕРЕЗ ПОЧТОВУЮ ПРОГРАММУ
// ==========================================

function sendBooking(form, routeName) {

    if (CONTACT_EMAIL === "YOUR_EMAIL@example.com") {

        alert(
            "Сначала укажите свою настоящую почту " +
            "в файле script.js в переменной CONTACT_EMAIL."
        );

        return;

    }

    const data = new FormData(form);

    const name = data.get("name");
    const contact = data.get("contact");
    const message = data.get("message") || "Без комментария";

    const subject = encodeURIComponent(
        "Заявка на туристический маршрут: " + routeName
    );

    const body = encodeURIComponent(
        "Имя: " + name +
        "\nКонтакт: " + contact +
        "\nМаршрут: " + routeName +
        "\nКомментарий: " + message
    );

    window.location.href =
        "mailto:" + CONTACT_EMAIL +
        "?subject=" + subject +
        "&body=" + body;

}


// Форма главной страницы

const mainForm =
    document.querySelector("#booking-form");

if (mainForm) {

    mainForm.addEventListener("submit", event => {

        event.preventDefault();

        const route =
            document.querySelector("#booking-route").value;

        sendBooking(mainForm, route);

    });

}


// Форма страницы маршрута

const routeForm =
    document.querySelector("#route-booking-form");

if (routeForm) {

    routeForm.addEventListener("submit", event => {

        event.preventDefault();

        const route =
            document.querySelector("#selected-route").value;

        sendBooking(routeForm, route);

    });

}
