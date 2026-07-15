(function(){let e=document.createElement(`link`).relList;if(e&&e.supports&&e.supports(`modulepreload`))return;for(let e of document.querySelectorAll(`link[rel="modulepreload"]`))n(e);new MutationObserver(e=>{for(let t of e)if(t.type===`childList`)for(let e of t.addedNodes)e.tagName===`LINK`&&e.rel===`modulepreload`&&n(e)}).observe(document,{childList:!0,subtree:!0});function t(e){let t={};return e.integrity&&(t.integrity=e.integrity),e.referrerPolicy&&(t.referrerPolicy=e.referrerPolicy),e.crossOrigin===`use-credentials`?t.credentials=`include`:e.crossOrigin===`anonymous`?t.credentials=`omit`:t.credentials=`same-origin`,t}function n(e){if(e.ep)return;e.ep=!0;let n=t(e);fetch(e.href,n)}})();var e=document.querySelector(`.form`),t=document.querySelector(`.input`),n=document.querySelector(`.card-list`),r=document.querySelector(`.empty`);e?.addEventListener(`submit`,s),n?.addEventListener(`click`,c),n?.addEventListener(`click`,l),i();function i(){let e=n?.querySelectorAll(`.card-items`);e&&(e.length===0?r?.classList.remove(`none`):r?.classList.add(`none`))}function a(){let e=[];document.querySelectorAll(`.card-items`).forEach(t=>{let n=t.querySelector(`.text`);n&&e.push({text:n.textContent??``,done:n.classList.contains(`text--done`)})}),localStorage.setItem(`tasks`,JSON.stringify(e))}function o(){let e=localStorage.getItem(`tasks`);e&&JSON.parse(e).forEach(e=>{n?.insertAdjacentHTML(`beforeend`,`
                <li class="card-items">
                    <span class="text ${e.done?`text--done`:``}">${e.text}</span>
                    <div class="btn-group">
                        <button class="btn btn__success"><i class="fa fa-check"></i></button>
                        <button class="btn btn__danger"><i class="fa fa-times"></i></button>
                    </div>
                </li>
                
                `)})}function s(e){if(e.preventDefault(),!t||!n)return;let r=t.value.trim();if(r===``)return;let o=`
        <li class="card-items">
            <span class="text">${r}</span>
            <div class="btn-group">
                <button class="btn btn__success"><i class="fa fa-pencil"></i></button>
                <button class="btn btn__danger"><i class="fa fa-times"></i></button>
            </div>
        </li>
    `;n.insertAdjacentHTML(`beforeend`,o),t.value=``,t.focus(),i(),a()}function c(e){let t=e.target;if(t&&t.closest(`.btn__danger`)){let e=t.closest(`.card-items`);e&&e.remove()}i(),a()}function l(e){let t=e.target;if(t&&t.closest(`.btn__success`)){let e=t.closest(`.card-items`);if(e){let t=e.querySelector(`.text`);t&&t.classList.toggle(`text--done`),a()}}}o(),i();