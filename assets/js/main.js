/* console.log('1. Hola muchachos como estan?')

setTimeout(() => {
    console.log('2. Lamento llegar tarde')
}, 2000)

console.log('3. soy el último mensaje') */


// Callbacks -> Es una función que paso como argumento a otra función

/* const getUserId = (id, fn) => {
    setTimeout(() => {
        const user = { id, name: 'Alan' }
        console.log(user)
        fn(null, user)
    }, 500)
}

const getOrders = (userId, fn) => {
    setTimeout(() => {
        const orders = [
            {id: 102, userId, total: 25990}, 
            {id: 103, userId, total: 14990}
        ]
        console.log(orders)
        fn(null, orders)
    }, 2000)
}

const getShipping = (orderId, fn) => {
    setTimeout(() => {
        const shipping = { orderId, carrier: 'Correos de Chile', tracking: 'CX123'}
        console.log(shipping)
        fn(null, shipping)
    }, 1000)
}

const getTrackingStatus= (trackingCode, fn) => {
    setTimeout(() => {
        const status = { trackingCode, state: 'En reparto'}
        console.log(status)
        fn(null, status)
    }, 500)
}


// Callback Hell -> Mala práctica -> Propio de Ecmascript 5
getUserId(1, (err, user) => {
    if(err) return console.error('Error user: ', err)
    console.log('usuario recibido', user)
    getOrders(user.id, (err, orders) => {
        if (err) return console.error("Error orders: ", err);
        const lastOrder = orders[orders.length - 1]
        getShipping(lastOrder.id, (err, shipping) => {
            if (err) return console.error("Error shipping: ", err);
            getTrackingStatus(shipping.tracking, (err, status) => {
                if (err) return console.error("Error shipping: ", err);
                console.log('Estado Final')
                console.log({
                    user,
                    orders,
                    shipping,
                    status
                })
            })
        })
    })
})
 */

//ES6

/*

ES5 -> Js antiguo
ES6 -> 2015 -> Moderno -> Sento las bases de la sintaxis moderna

ES5         ES6

var         let y const
function    arrow function


*/


// Promesas -> ES6

/* Son una clase que permite trabahjar con código asincrono en Javcascript*/ 



class UserError extends Error {
  constructor(message, statusCode) {
    super(message);
    this.name = "UserError";
    this.statusCode = statusCode;

    Error.captureStackTrace(this, this.constructor);
  }
}

const getUserId = (id) => {
    return new Promise((resolve, reject) => {
        setTimeout(() => {
            if(!id) {
                const error = new UserError('Error al obtener el usuario', 404)
                reject(error)
                return
            }

            const user = {id, name: 'Alan'}

            console.log('Usuario Obtenido: ', user)

            resolve(user)
        }, 3000)
    })
}
/* 
getUserId(2)
    .then(user => {
        user.name = 'Juan'
        console.log(user)
        return user
    })
    .then(user => {
        user.ocupacion = 'Desarrollador Senior'
        console.log(user)
    })
    .catch(err => console.error(err))
    .finally(() => {
        console.log('Esto que esta aqui es el finally')
    })

 */
/* 
3 Estados de las promesas 

Fullfill -> Cuando la promesa se cumple satisfactoria


Reject -> Cuando la promesa male sal -> No se cumplio


Pending -> La promesa no logra ni resolver ni rechazar


*/

// async/await -> Sugar Sintax para las promesas
//                lo que busca es simplificar la escitura del código sincrono con el asincrono
//                generando una sintaxis sincronica para esciribir código asincono

const crearOrdenUsuario = async(id) => {
    try {
        console.log('1. Vamos a empezar aqui')
        const user = await getUserId() // Toma 3 segundos
        console.log('3. Ya se obtuvo el usuario')
        return user
        
    } catch (error) {
        if (error instanceof UserError) {
            console.log('Ejecutamos lógica para el UserError', error)
            return
        }

        throw new Error('Error común')
    }
}

crearOrdenUsuario(2)

//JSON -> JavaScript Object Notation