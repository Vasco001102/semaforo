$(document).ready(function() {
    
    
    var estado = "desligado";
    
    
    $("#btnLiga").click(function() {
        
        $(".luz").removeClass("acesa");
        
        $("#luzVermelha").addClass("acesa");
        
        $("#textoEstado").text("VERMELHO");
        
        $("#textoEstado").css("color", "red");
        
        
        estado = "vermelho";
        
        
        $("#btnLiga").prop("disabled", true);
        
        $("#btnAmarelo").prop("disabled", false);
        
        $("#btnVerde").prop("disabled", false);
        
        $("#btnDesliga").prop("disabled", false);
        
        
        beep(300);
        
    });
    
    
    $("#btnAmarelo").click(function() {
        
        if (estado != "desligado") {
            
            $(".luz").removeClass("acesa");
            
            $("#luzAmarela").addClass("acesa");
            
            $("#textoEstado").text("AMARELO");
            
            $("#textoEstado").css("color", "yellow");
            
            estado = "amarelo";
            
            beep(400);
        }
        
    });
    
    
    $("#btnVerde").click(function() {
        
        if (estado != "desligado") {
            
            $(".luz").removeClass("acesa");
            
            $("#luzVerde").addClass("acesa");
            
            $("#textoEstado").text("VERDE");
            
            $("#textoEstado").css("color", "green");
            
            estado = "verde";
            
            beep(500);
        }
        
    });
    
    
    $("#btnDesliga").click(function() {
        
        $(".luz").removeClass("acesa");
        
        $("#textoEstado").text("DESLIGADO");
        
        $("#textoEstado").css("color", "white");
        
        estado = "desligado";
        
        
        $("#btnLiga").prop("disabled", false);
        
        $("#btnAmarelo").prop("disabled", true);
        
        $("#btnVerde").prop("disabled", true);
        
        $("#btnDesliga").prop("disabled", true);
        
        beep(200);
        
    });
    
    
    function beep(freq) {
        
        try {
            
            var context = new (window.AudioContext || window.webkitAudioContext)();
            
            var osc = context.createOscillator();
            
            var gain = context.createGain();
            
            osc.connect(gain);
            gain.connect(context.destination);
            
            osc.frequency.value = freq;
            
            gain.gain.value = 0.1;
            
            osc.start();
            
            setTimeout(function() {
                osc.stop();
            }, 200);
            
        } catch(e) {
            console.log("som não funciona");
        }
    }
    
    
});