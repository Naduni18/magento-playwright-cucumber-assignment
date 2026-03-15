Feature: Product and cart operations

  Scenario: Search product and manage cart
    Given I open the Magento frontend
    When I search for a product
    And I add the product to the cart
    Then I should see the cart updated
    When I open the cart page
    Then I should see the cart item
    When I update the cart quantity
    Then I should see the updated quantity
    When I remove the item from cart
    Then I should see the cart is empty