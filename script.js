document.getElementById('csvFile').addEventListener('change', function(event) {
            const file = event.target.files[0];
            if (!file) return;

            Papa.parse(file, {
                header: true,
                complete: function(results) {
                    const jsonData = JSON.stringify(results.data, null, 2);
                    document.getElementById('output').textContent = jsonData;
                }
            });
        });