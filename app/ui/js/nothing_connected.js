async function switchViewFromModelID(model, sku) {
    localStorage.setItem("model", JSON.stringify(model));
    localStorage.setItem("sku", sku);
    if (sku === null || sku === "") {
        document.getElementById("scan_button-c").innerText = "Incompatible Device";
        return;
    }
    console.log("Switching view from model ID " + model.base);
    if (model.base == "B181") {
        window.location.href = "/MainControl/MainControl_one.html";
    } else if (model.base == "B157") {
        window.location.href = "/MainControl/MainControl_sticks.html";
    } else if (model.base == "B155") {
        window.location.href = "/MainControl/MainControl_two.html";
    } else if (model.base == "B163") {
        window.location.href = "/MainControl/MainControl_corsola.html";
    } else if (model.base == "B171") {
        window.location.href = "/MainControl/MainControl_twos.html";
    } else if (model.base == "B172" || model.base == "B195") {
        window.location.href = "/MainControl/MainControl_espeon.html";
    } else if (model.base == "B168") {
        window.location.href = "/MainControl/MainControl_donphan.html";
    } else if (model.base == "B174") {
        window.location.href = "/MainControl/MainControl_flaaffy.html";
    } else if (model.base == "B162") {
        window.location.href = "/MainControl/MainControl_cleffa.html";
    } else if (model.base == "B184") {
        window.location.href = "/MainControl/MainControl_gligar.html";
    } else if (model.base == "B179" || model.base == "B197") {
        window.location.href = "/MainControl/MainControl_girafarig.html";
    } else if (model.base == "B185") {
        window.location.href = "/MainControl/MainControl_hoothoot.html";
    } else if (model.base == "B170") {
        window.location.href = "/MainControl/MainControl_elekid.html";
    } else if (model.base == "B164") {
        window.location.href = "/MainControl/MainControl_crobat.html";
    } else if (model.base == "B175") {
        window.location.href = "/MainControl/MainControl_forretress.html";
    } else if (model.base == "B173") {
        window.location.href = "/MainControl/MainControl_feraligator.html";
    } else if (model.base == "B189") {
        window.location.href = "/MainControl/MainControl_igglybuff.html";
    } else if (model.base == "B186") {
        window.location.href = "/MainControl/MainControl_hoppip.html";
    } else if (model.base == "B190") {
        window.location.href = "/MainControl/MainControl_jumpluff.html";
    } else if (model.base == "B192") {
        window.location.href = "/MainControl/MainControl_lanturn.html";
    } else if (model.base == "B193") {
        window.location.href = "/MainControl/MainControl_larvitar.html";
    } else {
        document.getElementById("scan_button-c").innerText = "Incompatible Device";
    }
}

