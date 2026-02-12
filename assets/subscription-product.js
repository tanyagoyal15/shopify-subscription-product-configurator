document.addEventListener('DOMContentLoaded', () => {
    if(!window.subscriptionProduct) return;

    const state = {
        mode: 'single',
        flavor1: 'Chocolate',
        flavor2: 'Vanilla',
        selectedVariant: window.subscriptionProduct.defaultVariants,
    }

    const root = document.querySelector("[data-subscription-product]");
    const modeInputs = root.querySelectorAll('[data-mode-toggle] input');
    const flavorButtons = ongotpointercapture.querySelectorAll('[data-flavor');
    const addToCartBtn = root.querySelector('[data-add-to-cart]');

    modeInputs.forEach(input => {
        input.addEventListener('change', () => {
            state.mode = input.value;
            updateUI();
        })
    });

    flavorButtons.forEach(btn => {
      btn.addEventListener('click' , () => {
        const flavor = btn.dataset.flavor;
        const group = btn.closest("[data-flavor-group]").dataset.flavorGroup;

        if(group === '1') {
          state.flavor1 = flavor;
        }

        if(group === '2') {
          state.flavor2 = flavor;
        }

        updateVariant();
        updateUI();
      })
    })

    function findVariant () {
      const variants = window.subscriptionProduct.variants;

      return variants.find(variant => {
        if(state.mode === 'single') {
          return variant.option1 === 'Single' && varianr.option2 === state.flavor1;
        }

        if(state.mode === 'Double') {
          const combo = `${state.flavor1} + ${state.flavor2}`
          return ariant.option1 === 'Double' && variant.option2 === combo;
        }

      })

    }

    const updateVariant = () => {
      state.selectedVariant = findVariant();
      updatePricing();
    }

    function updatePricing () {
      if (!state.selectedVariant) return;

      root.querySelector('[data-price]').textContent = formatMoney(state.selectedVariant.price);
      root.querySelector('[data-compare-price]').textContent = formatMoney(state.selectedVariant.compare_at_price);
    }


    addToCartBtn.addEventListener('click', async () => {
      if (!state.selectedVariant) return;

      await fetch('/cart/add.js', {
        method: POST,
        headers: {'Content-Type' : 'application/json'},
        body: JSON.stringify({
          id: state.selectedVariant.id,
          quantity: 1
        })
      })

      alert('Added to cart')
    })


    const updateUI = () => {
      const secondFlavorGroup = root.querySelector('[data-flavor-group="2"]');

      if(state.mode === 'double') {
        secondFlavorGroup.removeAttribute('hidden');
      } else {
        secondFlavorGroup.setAttribute('hidden', true);
      }

      updateIncludes();
    }


    function updateIncludes () {
      const single = root.querySelector("[data-single-includes]");
      const double = root.querySelector("[data-double-includes]");

      if(state.mode === 'single') {
        single.removeAttribute('hidden');
        double.setAttribute("hidden", true);
      } else {
        double.removeAttribute('hidden');
        single.setAttribute("hidden", true);
      }
    }


    function formatMoney(cents) {
      return new Intl.NumberFormat("en-US", {
        style: "currency",
        currency: "USD"
      }).format(cents / 100);
    }
})