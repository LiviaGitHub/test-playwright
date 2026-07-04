
---

# 1. for (Loop)

Serve para repetir algo.

```javascript
const numbers = [1, 2, 3, 4];

for (let i = 0; i < numbers.length; i++) {
    console.log(numbers[i]);
}
```

Resultado

```
1
2
3
4
```

Também existe:

```javascript
for (const number of numbers) {
    console.log(number);
}
```

Muito usado.

---

# 2. if

Tomar decisões.

```javascript
const age = 18;

if (age >= 18) {
    console.log("Adult");
} else {
    console.log("Child");
}
```

---

# 3. Arrays

É uma lista.

```javascript
const fruits = ["Apple", "Banana", "Orange"];
```

Adicionar

```javascript
fruits.push("Mango");
```

Remover

```javascript
fruits.pop();
```

Tamanho

```javascript
fruits.length;
```

---

# 4. Objetos

Muito comum em API.

```javascript
const user = {
    name: "Livia",
    age: 39
};
```

Ler

```javascript
console.log(user.name);
```

---

# 5. Funções

```javascript
function sum(a, b) {
    return a + b;
}

console.log(sum(5,3));
```

Arrow Function

```javascript
const sum = (a,b) => a+b;
```

---

# 6. map()

Transforma os elementos.

```javascript
const numbers = [1,2,3];

const result = numbers.map(n => n*2);

console.log(result);
```

Resultado

```
[2,4,6]
```

---

# 7. filter()

Filtra.

```javascript
const numbers=[1,2,3,4,5];

const even = numbers.filter(n=>n%2===0);

console.log(even);
```

Resultado

```
[2,4]
```

---

# 8. find()

Encontra um elemento.

```javascript
const users = [
    {id:1},
    {id:2},
    {id:3}
];

const user = users.find(u=>u.id===2);

console.log(user);
```

Resultado

```
{id:2}
```

---

# 9. reduce()

Soma, conta, agrupa...

```javascript
const numbers=[1,2,3];

const total = numbers.reduce((sum,n)=>sum+n,0);

console.log(total);
```

Resultado

```
6
```

---

# 10. sort()

Ordenar.

```javascript
const numbers=[7,2,9,1];

numbers.sort((a,b)=>a-b);

console.log(numbers);
```

Resultado

```
[1,2,7,9]
```

---

# 11. Set (remove duplicados)

Muito usado.

```javascript
const arr=[1,2,2,3];

const unique=[...new Set(arr)];

console.log(unique);
```

Resultado

```
[1,2,3]
```

---

# 12. includes()

```javascript
const fruits=["Apple","Banana"];

console.log(fruits.includes("Apple"));
```

Resultado

```
true
```

---

# 13. forEach()

Percorre todos.

```javascript
numbers.forEach(n=>{
    console.log(n);
});
```

---

# O que cai MUITO em entrevistas

| Método       | Quando usar               |
| ------------ | ------------------------- |
| `for`        | Percorrer arrays          |
| `if`         | Decisões                  |
| `map()`      | Transformar elementos     |
| `filter()`   | Filtrar elementos         |
| `find()`     | Encontrar um item         |
| `reduce()`   | Somar, contar, agrupar    |
| `sort()`     | Ordenar                   |
| `Set`        | Remover duplicados        |
| `includes()` | Verificar existência      |
| `Objetos`      | Trabalhar com JSON e APIs |

