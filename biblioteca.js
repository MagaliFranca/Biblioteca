var __awaiter = (this && this.__awaiter) || function (thisArg, _arguments, P, generator) {
    function adopt(value) { return value instanceof P ? value : new P(function (resolve) { resolve(value); }); }
    return new (P || (P = Promise))(function (resolve, reject) {
        function fulfilled(value) { try { step(generator.next(value)); } catch (e) { reject(e); } }
        function rejected(value) { try { step(generator["throw"](value)); } catch (e) { reject(e); } }
        function step(result) { result.done ? resolve(result.value) : adopt(result.value).then(fulfilled, rejected); }
        step((generator = generator.apply(thisArg, _arguments || [])).next());
    });
};
var __generator = (this && this.__generator) || function (thisArg, body) {
    var _ = { label: 0, sent: function() { if (t[0] & 1) throw t[1]; return t[1]; }, trys: [], ops: [] }, f, y, t, g = Object.create((typeof Iterator === "function" ? Iterator : Object).prototype);
    return g.next = verb(0), g["throw"] = verb(1), g["return"] = verb(2), typeof Symbol === "function" && (g[Symbol.iterator] = function() { return this; }), g;
    function verb(n) { return function (v) { return step([n, v]); }; }
    function step(op) {
        if (f) throw new TypeError("Generator is already executing.");
        while (g && (g = 0, op[0] && (_ = 0)), _) try {
            if (f = 1, y && (t = op[0] & 2 ? y["return"] : op[0] ? y["throw"] || ((t = y["return"]) && t.call(y), 0) : y.next) && !(t = t.call(y, op[1])).done) return t;
            if (y = 0, t) op = [op[0] & 2, t.value];
            switch (op[0]) {
                case 0: case 1: t = op; break;
                case 4: _.label++; return { value: op[1], done: false };
                case 5: _.label++; y = op[1]; op = [0]; continue;
                case 7: op = _.ops.pop(); _.trys.pop(); continue;
                default:
                    if (!(t = _.trys, t = t.length > 0 && t[t.length - 1]) && (op[0] === 6 || op[0] === 2)) { _ = 0; continue; }
                    if (op[0] === 3 && (!t || (op[1] > t[0] && op[1] < t[3]))) { _.label = op[1]; break; }
                    if (op[0] === 6 && _.label < t[1]) { _.label = t[1]; t = op; break; }
                    if (t && _.label < t[2]) { _.label = t[2]; _.ops.push(op); break; }
                    if (t[2]) _.ops.pop();
                    _.trys.pop(); continue;
            }
            op = body.call(thisArg, _);
        } catch (e) { op = [6, e]; y = 0; } finally { f = t = 0; }
        if (op[0] & 5) throw op[1]; return { value: op[0] ? op[1] : void 0, done: true };
    }
};
var Livro = /** @class */ (function () {
    function Livro(titulo, autor) {
        this.titulo = titulo;
        this.autor = autor;
        this.status = "disponivel";
    }
    Livro.prototype.emprestar = function () {
        if (this.status === "disponivel") {
            this.status = "emprestado";
            return "Livro \"".concat(this.titulo, "\" foi emprestado.");
        }
        else {
            return "Livro \"".concat(this.titulo, "\" j\u00E1 est\u00E1 emprestado.");
        }
    };
    Livro.prototype.devolver = function () {
        if (this.status === "emprestado") {
            this.status = "disponivel";
            return "Livro \"".concat(this.titulo, "\" foi devolvido.");
        }
        else {
            return "Livro \"".concat(this.titulo, "\" j\u00E1 estava disponivel");
        }
    };
    return Livro;
}());
var Biblioteca = /** @class */ (function () {
    function Biblioteca(nome, localizacao) {
        this.nome = nome;
        this.localizacao = localizacao;
        this.livros = [];
    }
    Biblioteca.prototype.adicionarLivro = function (livro) {
        this.livros.push(livro);
    };
    Biblioteca.prototype.emprestarLivro = function (titulo) {
        return __awaiter(this, void 0, void 0, function () {
            var livro;
            return __generator(this, function (_a) {
                switch (_a.label) {
                    case 0:
                        livro = this.livros.find(function (l) { return l.titulo === titulo; });
                        if (!livro) return [3 /*break*/, 2];
                        return [4 /*yield*/, new Promise(function (resolve) { return setTimeout(resolve, 400); })];
                    case 1:
                        _a.sent();
                        return [2 /*return*/, livro.emprestar()];
                    case 2: return [2 /*return*/, "Livro \"".concat(titulo, "\" n\u00E3o encontrado na biblioteca.")];
                }
            });
        });
    };
    Biblioteca.prototype.devolverLivro = function (titulo) {
        return __awaiter(this, void 0, void 0, function () {
            var livro;
            return __generator(this, function (_a) {
                switch (_a.label) {
                    case 0:
                        livro = this.livros.find(function (l) { return l.titulo === titulo; });
                        if (!livro) return [3 /*break*/, 2];
                        return [4 /*yield*/, new Promise(function (resolve) { return setTimeout(resolve, 400); })];
                    case 1:
                        _a.sent();
                        return [2 /*return*/, livro.devolver()];
                    case 2: return [2 /*return*/, "Livro \"".concat(titulo, "\" n\u00E3o encontrado na biblioteca.")];
                }
            });
        });
    };
    return Biblioteca;
}());
function main() {
    return __awaiter(this, void 0, void 0, function () {
        var biblioteca, _a, _b, _c, _d, _e, _f, _g, _h;
        return __generator(this, function (_j) {
            switch (_j.label) {
                case 0:
                    biblioteca = new Biblioteca("Aponti", "Rua da Guia");
                    biblioteca.adicionarLivro(new Livro("O Alquimista", "Paulo Coelho"));
                    biblioteca.adicionarLivro(new Livro("Marley & Eu", "John Grogan"));
                    _b = (_a = console).log;
                    return [4 /*yield*/, biblioteca.emprestarLivro("O Alquimista")];
                case 1:
                    _b.apply(_a, [_j.sent()]);
                    _d = (_c = console).log;
                    return [4 /*yield*/, biblioteca.emprestarLivro("O Alquimista")];
                case 2:
                    _d.apply(_c, [_j.sent()]);
                    _f = (_e = console).log;
                    return [4 /*yield*/, biblioteca.devolverLivro("O Alquimista")];
                case 3:
                    _f.apply(_e, [_j.sent()]);
                    _h = (_g = console).log;
                    return [4 /*yield*/, biblioteca.devolverLivro("O Alquimista")];
                case 4:
                    _h.apply(_g, [_j.sent()]);
                    return [2 /*return*/];
            }
        });
    });
}
main();
