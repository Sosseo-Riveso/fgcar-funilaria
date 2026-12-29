/**
 * @OnlyCurrentDoc
 * ============================================================================
 * FG CAR FUNILARIA E PINTURA - GOOGLE APPS SCRIPT WEBHOOK (MINI CRM)
 * ============================================================================
 * 
 * INSTRUÇÕES PARA SUPORTAR EXCLUSÃO / LIMPEZA DIRETAMENTE NA PLANILHA:
 * 1. Abra a planilha Google Sheets conectada ao Mini CRM da FG Car.
 * 2. No menu superior, clique em: Extensões > Apps Script.
 * 3. Substitua o código pelo código abaixo e clique em "Implantar" > "Gerenciar implantações" > Editar (ícone de lápis) > Versão: "Nova versão" > Implantar.
 * ============================================================================
 */

// ============================================================================
// PROTEÇÃO CONTRA ENVIOS EXTERNOS INDEVIDOS (mesma regra do Worker sosseo-crm)
// - honeypot (campo oculto "website"/"hp"...) e descartado em silencio;
// - telefone precisa de DDD + 8/9 digitos (rejeita vazio e "0");
// - nome entre 2 e 80 caracteres; campos limitados em tamanho;
// - rate limit por telefone (CacheService: 5 envios por 10 minutos);
// - acoes administrativas restritas a lista permitida.
// ============================================================================
var CAMPOS_HONEYPOT = ['website', 'site', 'url_site', 'honeypot', '_hp', 'hp', 'empresa_site'];
var ACOES_PERMITIDAS = ['clear', 'delete', 'delete_month', 'prune_year'];

function textoCurto_(valor, max) {
  return String(valor === null || valor === undefined ? '' : valor)
    .replace(/[\u0000-\u001F\u007F]+/g, ' ')
    .replace(/\s+/g, ' ')
    .trim()
    .substring(0, max || 120);
}

function soDigitos_(valor) {
  return String(valor === null || valor === undefined ? '' : valor).replace(/\D/g, '');
}

function telefoneValido_(valor) {
  var d = soDigitos_(valor);
  if (d.length >= 12 && d.indexOf('55') === 0) d = d.substring(2);
  if (d.length > 11 && d.charAt(0) === '0') d = d.substring(1);
  return d.length === 10 || d.length === 11;
}

function honeypotPreenchido_(dados) {
  if (!dados || typeof dados !== 'object') return false;
  for (var i = 0; i < CAMPOS_HONEYPOT.length; i++) {
    var campo = CAMPOS_HONEYPOT[i];
    if (Object.prototype.hasOwnProperty.call(dados, campo) && String(dados[campo] === null || dados[campo] === undefined ? '' : dados[campo]).trim() !== '') {
      return true;
    }
  }
  return false;
}

function limiteDeEnvioExcedido_(telefone) {
  try {
    var cache = CacheService.getScriptCache();
    var chave = 'rl:' + soDigitos_(telefone);
    var atual = Number(cache.get(chave) || 0);
    if (atual >= 5) return true;
    cache.put(chave, String(atual + 1), 600);
  } catch (err) {}
  return false;
}

// ============================================================================
// LAYOUT CANÔNICO DA PLANILHA (9 colunas) — leitura tolerante + migração
// ----------------------------------------------------------------------------
// A planilha pode estar no layout legado (Data, Hora, Nome, Telefone, Pagina,
// Tipo) e receber linhas novas no layout de 9 colunas [ID, Data, Hora, Nome,
// Telefone, Pagina, Origem, Tipo, Timestamp]. Sem alinhamento o doGet lê tudo
// deslocado (inclusive a Hora, que o Sheets serializa ancorada em 1899-12-30).
// Estas funções leem por cabeçalho, recuperam linhas deslocadas e migram a
// planilha para o layout canônico, gravando Data/Hora como texto.
// ============================================================================
var CABECALHO_CANONICO_ = ['ID', 'Data', 'Hora', 'Nome', 'Telefone', 'Pagina', 'Origem', 'Tipo', 'Timestamp'];
var CAMPOS_CANONICOS_ = ['id', 'data', 'hora', 'nome', 'telefone', 'pagina', 'origem', 'tipo', 'timestamp'];

function textoCabecalho_(valor) {
  return textoCurto_(valor, 40)
    .toLowerCase()
    .replace(/[áàâãä]/g, 'a')
    .replace(/[éèêë]/g, 'e')
    .replace(/[íìîï]/g, 'i')
    .replace(/[óòôõö]/g, 'o')
    .replace(/[úùûü]/g, 'u')
    .replace(/ç/g, 'c');
}

function nomeCabecalho_(valor) {
  var nome = textoCabecalho_(valor);
  if (nome === 'whatsapp' || nome === 'celular') return 'telefone';
  return nome;
}

function fusoDaPlanilha_() {
  try {
    return SpreadsheetApp.getActiveSpreadsheet().getSpreadsheetTimeZone() || 'America/Sao_Paulo';
  } catch (err) {
    return 'America/Sao_Paulo';
  }
}

function doisDigitos_(n) {
  var numero = Number(n) || 0;
  return (numero < 10 ? '0' : '') + numero;
}

/** Epoch (ms) de uma data/hora de parede (ano, mes, dia, hora, minuto) no fuso informado. */
function epochNoFuso_(ano, mes, dia, hora, minuto, tz) {
  var parede = Date.UTC(ano, mes - 1, dia, hora, minuto, 0);
  var partes = Utilities.formatDate(new Date(parede), tz, 'yyyy-MM-dd HH:mm:ss').split(/[- :]/);
  var comoUtc = Date.UTC(Number(partes[0]), Number(partes[1]) - 1, Number(partes[2]), Number(partes[3]), Number(partes[4]), Number(partes[5]));
  return parede - (comoUtc - parede);
}

/** Converte células de Data/Hora (Date ou texto, inclusive ISO 1899-12-30) em texto canônico. */
function formatarDataHoraCelula_(valorData, valorHora, tz) {
  var data = '';
  var hora = '';
  var timestamp = 0;

  if (valorData instanceof Date && !isNaN(valorData.getTime())) {
    data = Utilities.formatDate(valorData, tz, 'dd/MM/yyyy');
  } else {
    var textoData = textoCurto_(valorData, 32);
    var isoData = textoData.match(/^(\d{4})-(\d{2})-(\d{2})/);
    var brData = textoData.match(/^(\d{1,2})\/(\d{1,2})\/(\d{4})$/);
    if (isoData) data = isoData[3] + '/' + isoData[2] + '/' + isoData[1];
    else if (brData) data = doisDigitos_(brData[1]) + '/' + doisDigitos_(brData[2]) + '/' + brData[3];
    else data = textoData; // preserva vazio/"Hoje" sem inventar data
  }

  if (valorHora instanceof Date && !isNaN(valorHora.getTime())) {
    hora = Utilities.formatDate(valorHora, tz, 'HH:mm');
  } else {
    var textoHora = textoCurto_(valorHora, 32);
    if (/^\d{4}-\d{2}-\d{2}T/.test(textoHora)) {
      var dataHora = new Date(textoHora);
      hora = isNaN(dataHora.getTime()) ? '' : Utilities.formatDate(dataHora, tz, 'HH:mm');
    } else {
      var hm = textoHora.match(/^(\d{1,2}):(\d{2})/);
      if (hm) hora = doisDigitos_(hm[1]) + ':' + hm[2];
    }
  }

  var dataOk = data.match(/^(\d{2})\/(\d{2})\/(\d{4})$/);
  if (dataOk) {
    var horaOk = hora.match(/^(\d{2}):(\d{2})$/);
    var hh = horaOk ? Number(horaOk[1]) : 12;
    var mi = horaOk ? Number(horaOk[2]) : 0;
    timestamp = epochNoFuso_(Number(dataOk[3]), Number(dataOk[2]), Number(dataOk[1]), hh, mi, tz);
  }
  return { data: data, hora: hora, timestamp: timestamp };
}

function linhaVazia_(linha) {
  if (!linha || !linha.length) return true;
  for (var i = 0; i < linha.length; i++) {
    var valor = linha[i];
    if (valor instanceof Date) return false;
    if (String(valor === null || valor === undefined ? '' : valor).trim() !== '') return false;
  }
  return true;
}

function indiceCampo_(cabecalho, campo) {
  for (var i = 0; i < cabecalho.length; i++) {
    if (cabecalho[i] === campo) return i;
  }
  return -1;
}

function contextoPlanilha_(sheet) {
  var valores = sheet.getDataRange().getValues();
  var tz = fusoDaPlanilha_();
  var cabecalho = valores.length ? valores[0].map(nomeCabecalho_) : [];
  var indices = {};
  CAMPOS_CANONICOS_.forEach(function (campo) { indices[campo] = indiceCampo_(cabecalho, campo); });
  var layout = 'desconhecido';
  if (indices.id === 0 && indices.data === 1 && indices.hora === 2 && indices.nome === 3) layout = 'canonico';
  else if (indices.data === 0 && indices.hora === 1 && indices.nome === 2) layout = 'legado';
  return { tz: tz, cabecalho: cabecalho, valores: valores, indices: indices, layout: layout };
}

/** Linha gravada no layout de 9 colunas dentro de uma planilha de layout legado. */
function linhaPareceDeslocada_(linha) {
  if (!linha || !linha.length) return false;
  if (/^lead_[A-Za-z0-9_-]{3,}$/i.test(textoCurto_(linha[0], 64))) return true;
  return !(linha[0] instanceof Date) && (linha[1] instanceof Date) && (linha[2] instanceof Date);
}

/** Converte uma linha crua em um lead normalizado (id, data, hora, nome, ...). */
function lerLeadDaLinha_(linha, ctx) {
  var bruto = {};
  if (ctx.layout !== 'canonico' && linhaPareceDeslocada_(linha)) {
    bruto = {
      id: linha[0], data: linha[1], hora: linha[2], nome: linha[3], telefone: linha[4],
      pagina: linha[5], origem: linha[6], tipo: linha[7], timestamp: linha[8]
    };
  } else {
    CAMPOS_CANONICOS_.forEach(function (campo) {
      var idx = ctx.indices[campo];
      bruto[campo] = idx >= 0 ? linha[idx] : '';
    });
  }
  var dataHora = formatarDataHoraCelula_(bruto.data, bruto.hora, ctx.tz);
  var timestamp = Number(bruto.timestamp);
  if (!isFinite(timestamp) || timestamp <= 0) timestamp = dataHora.timestamp || 0;
  var id = textoCurto_(bruto.id, 64);
  if (!/^[A-Za-z0-9_-]{4,64}$/.test(id)) id = timestamp ? ('lead_' + timestamp) : '';
  return {
    id: id,
    data: dataHora.data,
    hora: dataHora.hora,
    nome: textoCurto_(bruto.nome, 80),
    telefone: textoCurto_(bruto.telefone, 24),
    pagina: textoCurto_(bruto.pagina, 160),
    origem: textoCurto_(bruto.origem, 120),
    tipo: textoCurto_(bruto.tipo, 80),
    timestamp: timestamp || ''
  };
}

/**
 * Migra a planilha para o layout canônico de 9 colunas.
 * Idempotente: rodar de novo não altera nada e não apaga linhas.
 */
function normalizarPlanilha_() {
  var sheet = SpreadsheetApp.getActiveSpreadsheet().getActiveSheet();
  if (sheet.getLastRow() < 1) {
    sheet.getRange(1, 1, 1, CABECALHO_CANONICO_.length).setNumberFormat('@').setValues([CABECALHO_CANONICO_]);
    return { status: 'ok', layout: 'vazio', linhas: 0, deslocadas: 0 };
  }
  var ctx = contextoPlanilha_(sheet);
  var extrasCabecalho = [];
  var indiceExtras = [];
  for (var j = 0; j < ctx.cabecalho.length; j++) {
    var nomeColuna = ctx.cabecalho[j];
    if (nomeColuna && CAMPOS_CANONICOS_.indexOf(nomeColuna) === -1 && extrasCabecalho.indexOf(nomeColuna) === -1) {
      extrasCabecalho.push(nomeColuna);
      indiceExtras.push(j);
    }
  }
  var largura = CABECALHO_CANONICO_.length + extrasCabecalho.length;
  var saida = [CABECALHO_CANONICO_.concat(extrasCabecalho)];
  var deslocadas = 0;
  for (var i = 1; i < ctx.valores.length; i++) {
    var linha = ctx.valores[i];
    if (linhaVazia_(linha)) {
      var vazia = [];
      for (var v = 0; v < largura; v++) vazia.push('');
      saida.push(vazia);
      continue;
    }
    if (ctx.layout !== 'canonico' && linhaPareceDeslocada_(linha)) deslocadas++;
    var lead = lerLeadDaLinha_(linha, ctx);
    var nova = [
      lead.id, lead.data, lead.hora, lead.nome, lead.telefone, lead.pagina,
      lead.origem, lead.tipo, lead.timestamp === '' ? '' : Number(lead.timestamp)
    ];
    for (var e = 0; e < indiceExtras.length; e++) {
      var valorExtra = linha[indiceExtras[e]];
      nova.push(valorExtra === null || valorExtra === undefined ? '' : valorExtra);
    }
    saida.push(nova);
  }
  var intervalo = sheet.getRange(1, 1, saida.length, largura);
  intervalo.setNumberFormat('@');
  intervalo.setValues(saida);
  return { status: 'ok', layout: ctx.layout, linhas: saida.length - 1, deslocadas: deslocadas };
}

/** Grava um lead novo respeitando o cabeçalho vigente (nunca desalinha colunas). */
function gravarLeadNaPlanilha_(sheet, lead) {
  var ctx = contextoPlanilha_(sheet);
  var largura = Math.max(ctx.cabecalho.length, CABECALHO_CANONICO_.length);
  var linha = [];
  for (var j = 0; j < largura; j++) {
    var campo = ctx.cabecalho[j];
    linha.push((campo && Object.prototype.hasOwnProperty.call(lead, campo)) ? lead[campo] : '');
  }
  var proximaLinha = sheet.getLastRow() + 1;
  sheet.getRange(proximaLinha, 1, 1, linha.length).setNumberFormat('@').setValues([linha]);
}

/** Garante o layout canônico antes de qualquer leitura/gravação administrativa. */
function garantirLayoutCanonico_(sheet) {
  if (sheet.getLastRow() < 1) {
    sheet.getRange(1, 1, 1, CABECALHO_CANONICO_.length).setNumberFormat('@').setValues([CABECALHO_CANONICO_]);
    return;
  }
  var ctx = contextoPlanilha_(sheet);
  if (ctx.layout !== 'canonico') normalizarPlanilha_();
}

/** Função pública: execute uma única vez no editor do Apps Script. */
function normalizarPlanilha() {
  var resultado = normalizarPlanilha_();
  try { Logger.log(JSON.stringify(resultado)); } catch (err) {}
  return resultado;
}

/** Menu no Google Sheets para repetir a migração quando precisar. */
function onOpen() {
  try {
    SpreadsheetApp.getUi()
      .createMenu('CRM FG Car')
      .addItem('Normalizar planilha (layout 9 colunas)', 'normalizarPlanilha')
      .addToUi();
  } catch (err) {}
}

function doGet(e) {
  try {
    var sheet = SpreadsheetApp.getActiveSpreadsheet().getActiveSheet();
    var ctx = contextoPlanilha_(sheet);

    if (ctx.valores.length <= 1) {
      return ContentService.createTextOutput(JSON.stringify([]))
        .setMimeType(ContentService.MimeType.JSON);
    }

    var leads = [];
    for (var i = 1; i < ctx.valores.length; i++) {
      var linha = ctx.valores[i];
      if (linhaVazia_(linha)) continue;
      var lead = lerLeadDaLinha_(linha, ctx);
      leads.push({
        id: lead.id,
        data: lead.data,
        hora: lead.hora,
        nome: lead.nome,
        telefone: lead.telefone,
        pagina: lead.pagina,
        origem: lead.origem,
        tipo: lead.tipo,
        timestamp: lead.timestamp
      });
    }

    leads.reverse();

    return ContentService.createTextOutput(JSON.stringify(leads))
      .setMimeType(ContentService.MimeType.JSON);
  } catch (err) {
    return ContentService.createTextOutput(JSON.stringify({ error: err.toString() }))
      .setMimeType(ContentService.MimeType.JSON);
  }
}

function doPost(e) {
  try {
    var sheet = SpreadsheetApp.getActiveSpreadsheet().getActiveSheet();
    var data = {};
    
    if (e && e.postData && e.postData.contents) {
      data = JSON.parse(e.postData.contents);
    } else if (e && e.parameter) {
      data = e.parameter;
    }

    // Alinha a planilha ao layout canônico antes de ler/gravar (migra planilha
    // legada e recupera linhas que tenham entrado deslocadas).
    garantirLayoutCanonico_(sheet);

    // Comandos de Limpeza e Exclusão vindos do Mini CRM
    if (data && data.action) {
      var acao = String(data.action).toLowerCase().trim();
      if (ACOES_PERMITIDAS.indexOf(acao) === -1) {
        return ContentService.createTextOutput(JSON.stringify({ status: "error", message: "acao nao permitida" }))
          .setMimeType(ContentService.MimeType.JSON);
      }
      data.action = acao;
      var lastRow = sheet.getLastRow();
      var deletedCount = 0;

      if (data.action === 'clear') {
        if (lastRow > 1) {
          sheet.deleteRows(2, lastRow - 1);
          deletedCount = lastRow - 1;
        }
        return ContentService.createTextOutput(JSON.stringify({ status: "success", action: "clear", deleted: deletedCount }))
          .setMimeType(ContentService.MimeType.JSON);
      }

      if (lastRow > 1) {
        var numCols = Math.max(sheet.getLastColumn(), 8);
        var rows = sheet.getRange(2, 1, lastRow - 1, numCols).getValues();
        var targetId = data.id ? String(data.id).trim() : '';
        var targetTel = data.telefone ? String(data.telefone).replace(/\D/g, '') : '';
        var targetData = data.data ? String(data.data).trim() : '';
        var targetMonth = data.month ? String(data.month).trim() : '';
        var cutoffTime = new Date().getTime() - (365 * 24 * 60 * 60 * 1000);

        for (var i = rows.length - 1; i >= 0; i--) {
          var r = rows[i];
          var rowId = String(r[0] || '').trim();
          var rowDateVal = r[1];
          var rowDateStr = (rowDateVal instanceof Date)
            ? Utilities.formatDate(rowDateVal, "America/Sao_Paulo", "dd/MM/yyyy")
            : String(rowDateVal || '').trim();
          var rowTel = String(r[4] || r[3] || '').replace(/\D/g, '');

          var shouldDelete = false;

          if (data.action === 'delete') {
            if (targetId && rowId === targetId) {
              shouldDelete = true;
            } else if (targetTel && rowTel === targetTel && (!targetData || rowDateStr === targetData)) {
              shouldDelete = true;
            }
          } else if (data.action === 'delete_month' && targetMonth) {
            if (rowDateStr.indexOf('/' + targetMonth) !== -1 || rowDateStr.indexOf(targetMonth) !== -1) {
              shouldDelete = true;
            }
          } else if (data.action === 'prune_year') {
            var parts = rowDateStr.split('/');
            if (parts.length === 3) {
              var rowDt = new Date(parseInt(parts[2], 10), parseInt(parts[1], 10) - 1, parseInt(parts[0], 10)).getTime();
              if (rowDt < cutoffTime) shouldDelete = true;
            }
          }

          if (shouldDelete) {
            sheet.deleteRow(i + 2);
            deletedCount++;
          }
        }
      }

      return ContentService.createTextOutput(JSON.stringify({ status: "success", action: data.action, deleted: deletedCount }))
        .setMimeType(ContentService.MimeType.JSON);
    }

    // ----- DEFESAS DA PORTA DE ENTRADA (novo lead) -----
    // Honeypot preenchido = bot: responde sucesso sem gravar nada.
    if (honeypotPreenchido_(data)) {
      return ContentService.createTextOutput(JSON.stringify({ status: "success", ignored: true }))
        .setMimeType(ContentService.MimeType.JSON);
    }

    var nomeLimpo = textoCurto_(data.nome, 80);
    var telefoneLimpo = textoCurto_(data.telefone, 24);
    if (nomeLimpo.length < 2 || !telefoneValido_(telefoneLimpo)) {
      return ContentService.createTextOutput(JSON.stringify({ status: "error", message: "lead invalido: informe nome e telefone com DDD" }))
        .setMimeType(ContentService.MimeType.JSON);
    }
    if (limiteDeEnvioExcedido_(telefoneLimpo)) {
      return ContentService.createTextOutput(JSON.stringify({ status: "error", message: "muitos envios em sequencia" }))
        .setMimeType(ContentService.MimeType.JSON);
    }

    var idEnviado = textoCurto_(data.id, 64);
    var idSeguro = /^[A-Za-z0-9_-]{4,64}$/.test(idEnviado) ? idEnviado : "";

    var now = new Date();
    var fuso = fusoDaPlanilha_();
    var formattedDate = Utilities.formatDate(now, fuso, "dd/MM/yyyy");
    var formattedTime = Utilities.formatDate(now, fuso, "HH:mm");

    // Grava respeitando o cabeçalho canônico (nunca desalinha as colunas).
    gravarLeadNaPlanilha_(sheet, {
      id: idSeguro || ("lead_" + now.getTime()),
      data: textoCurto_(data.data, 10) || formattedDate,
      hora: textoCurto_(data.hora, 5) || formattedTime,
      nome: nomeLimpo,
      telefone: telefoneLimpo,
      pagina: textoCurto_(data.pagina, 160) || "/",
      origem: textoCurto_(data.origem, 120) || "Site FG Car",
      tipo: textoCurto_(data.tipo, 80) || "WhatsApp",
      timestamp: Number(data.timestamp) || now.getTime()
    });

    return ContentService.createTextOutput(JSON.stringify({ status: "success", received: nomeLimpo }))
      .setMimeType(ContentService.MimeType.JSON);
  } catch (err) {
    return ContentService.createTextOutput(JSON.stringify({ status: "error", message: err.toString() }))
      .setMimeType(ContentService.MimeType.JSON);
  }
}
