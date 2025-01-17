const {findUsersAccountBy} = require('../../../private/db-config-models');

const sendEmailMarginCall = (_userid) => {
    const {_email} = findUsersAccountBy(_userid);
    console.log('send email alert to ', _email, 'Margin is call')
}

module.exports = sendEmailMarginCall;