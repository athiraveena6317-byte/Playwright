Feature: E-commerce Application

@regression
    Scenario: Login to a e-commerce application to order products to the cart
    Given The username "standard_user" and password "secret_sauce" and click on the login button
    When The dashboard is displayed and the product "Sauce Labs Backpack" is added to the cart
    Then The mycart is displayed and click on the checkout button
    When The shipping details are entered and the continue button is clicked
    Then The summary of mycart is displayed
    When The finish button is clicked
    Then The order is placed and the message-Thank you for your order is displayed

@validation
    Scenario: Login Verification
    Given The username "<username>" and password "<password>" click on the login button
    Then Verify error message is displayed
    Examples:
        |username       |password     |
        |standard user  |secret_sauce |
        |standarduser   |secret_sauce |
