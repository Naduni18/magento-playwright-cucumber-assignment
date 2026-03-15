Feature: Admin orders grid

  Scenario: Login to admin and validate orders grid
    Given I open the Magento admin
    When I login as admin
    And I navigate to Orders page
    Then I should see the orders grid