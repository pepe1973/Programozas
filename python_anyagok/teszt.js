function shuffle(array) {
    array.sort(() => Math.random() - 0.5);
}

shuffle(kerdesek);

let blokk = document.querySelector('#blokk');
let tartalom = '';

for (let i = 0; i < kerdesek.length; i++) {
    shuffle(kerdesek[i].valaszok);
    tartalom += `<h3>${i + 1}. ${kerdesek[i].kerdes}</h3>`;
    tartalom += '<table>';
    for (let j = 0; j < kerdesek[i].valaszok.length; j++) {
        tartalom += '<tr>';
        tartalom += `<td><input type="radio" id=${kerdesek[i].valaszok[j]} name=${i}-ker /></td>`;
        tartalom += `<td> <label class=${i}-ker for=${kerdesek[i].valaszok[j]}>${kerdesek[i].valaszok[j]}</label></td>`;
        tartalom += '</tr>';
    }
    tartalom += '<tr>';
    tartalom += '<td></td>';
    tartalom += `<td><button onclick="megoldas('${i}-ker', '${kerdesek[i].joValasz}')">Helyes válasz</button></td>`;
    tartalom += '</tr>';
    tartalom += '</table>';
    if (i < kerdesek.length - 1) tartalom += '<hr />';
}

blokk.innerHTML = tartalom;

function megoldas(kerdes, helyes) {
    let kerdesek = document.getElementsByName(kerdes);
    let labels = document.getElementsByClassName(kerdes);

    let talalt = false;

    for (let i = 0; i < kerdesek.length; i++) {
        if (kerdesek[i].checked && labels[i].innerText === helyes)
            talalt = true;
    }

    if (talalt) {
        window.alert('Helyes válasz!');
        // window.location.reload();
    } else window.alert(`Nem talált! Helyes válasz:\n${helyes}`);
}
