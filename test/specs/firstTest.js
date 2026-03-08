describe('First test', async() => {

    it('should have the right title', async () => {
        await browser.url('https://rahulshettyacademy.com/loginpagePractise/');
        await browser.maximizeWindow();
       // const title = await browser.getTitle();
       // console.log('Page title:', title);
        //await expect(title).toBe('Swag Labs');
       // await expect(browser).toHaveTitle('LoginPage Practise | Rahul Shetty Academy');
        const username= await $('#username');
        await username.setValue('rahulshettyacademy');
        const password= await $('#password');   
        await password.setValue('learning');
        const signInButton = await $('#signInBtn');
        await signInButton.click();
        await browser.waitUntil(
            async () => (await signInButton.getAttribute('value')) === 'Sign In',
            {
                timeout: 5000,
                timeoutMsg: 'Expected title to be different after 5s'
            }
        );
        const errorMsg = await $('.alert-danger').getText();
        console.log('Error message:', errorMsg);
await expect(errorMsg).toContain('Old password "learning" is no longer valid. Please use the new password "Learning@830$3mK2"');
       // console.log('error msg:', await $('').getText());

    

});
}
);