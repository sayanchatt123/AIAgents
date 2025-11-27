Feature: Shopping Cart Management
  As a customer
  I want to add products to my cart
  So that I can purchase them later

  Scenario: Add iPhone X to cart and verify checkout
    Given I navigate to the login page
    When I enter username "rahulshettyacademy"
    And I enter password "learning"
    And I accept the terms and conditions
    And I click the sign in button
    Then I should be redirected to the products page
    
    When I wait for products to load
    And I add "iPhone X" to the cart
    Then the cart should be updated with 1 item
                                                                            
    When I proceed to checkout
    Then I should see "iPhone X" in the cart
    And the cart page should be loaded
