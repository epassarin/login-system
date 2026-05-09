const jwt = require('jsonwebtoken');
const users = require('../users.json');

const SECRET_KEY = 'senha_super_secreta';

exports.login = (req, res) => {
    const {email, password} = req.body;

    const user = users.find(
        u => u.email === email  && u.password === password);

    if (!user) {
        return res.status(401).json({message: 'Credenciais inválidas'});

        const token = jwt.sign(
            {id: user.id, email: user.mail},
            SECRET_KEY,
            { expiresIn: '1h'}
        );
        res.json({ token, name: user.name});

    };
        
}
