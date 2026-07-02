document.addEventListener('DOMContentLoaded', () => {
    const typeSelect = document.getElementById('convert-type');
    const inputField = document.getElementById('convert-input');
    const fromSelect = document.getElementById('convert-from');
    const toSelect = document.getElementById('convert-to');
    const resultDiv = document.getElementById('convert-result');

    const units = {
        weight: {
            'Grammes (g)': 1,
            'Onces (oz)': 28.3495,
            'Livres (lb)': 453.592
        },
        volume: {
            'Millilitres (ml)': 1,
            'Cuillères à café (c.à.c)': 5,
            'Cuillères à soupe (c.à.s)': 15,
            'Tasses (US Cups)': 236.588
        },
        temp: {
            'Celsius (°C)': 'C',
            'Fahrenheit (°F)': 'F'
        }
    };

    function populateUnits() {
        const type = typeSelect.value;
        const currentUnits = units[type];
        fromSelect.innerHTML = '';
        toSelect.innerHTML = '';

        Object.keys(currentUnits).forEach(unit => {
            const optFrom = document.createElement('option');
            optFrom.value = unit;
            optFrom.textContent = unit;
            fromSelect.appendChild(optFrom);

            const optTo = document.createElement('option');
            optTo.value = unit;
            optTo.textContent = unit;
            toSelect.appendChild(optTo);
        });

        // Set default "to" unit different from "from" if possible
        if (toSelect.options.length > 1) {
            toSelect.selectedIndex = 1;
        }

        convert();
    }

    function convert() {
        const type = typeSelect.value;
        const val = parseFloat(inputField.value) || 0;
        const from = fromSelect.value;
        const to = toSelect.value;

        if (type === 'temp') {
            let result;
            if (from === to) {
                result = val;
            } else if (from === 'Celsius (°C)') {
                result = (val * 9/5) + 32;
            } else {
                result = (val - 32) * 5/9;
            }
            resultDiv.textContent = `Résultat : ${result.toFixed(1)} ${to.split('(')[1].replace(')', '')}`;
        } else {
            const currentUnits = units[type];
            const valInBase = val * currentUnits[from];
            const result = valInBase / currentUnits[to];
            resultDiv.textContent = `Résultat : ${result.toFixed(2)} ${to.split('(')[1].replace(')', '')}`;
        }
    }

    typeSelect.addEventListener('change', populateUnits);
    inputField.addEventListener('input', convert);
    fromSelect.addEventListener('change', convert);
    toSelect.addEventListener('change', convert);

    // Initial population
    populateUnits();
});
