@inventoryownerpage
Feature: Inventory Owner Setup

  As an Inventory Management user
  I want to create a new Inventory Owner
  So that inventory can be assigned to the appropriate vendor

  Background:
    Given I navigate to the Orkla USMF dashboard

  Scenario Outline: Create Inventory Owner for a Vendor

    When I click on Inventory management and goto Inventory owners
      | Module               | Parent                | Child               | Menu             |
      | Inventory management | Inquiries and reports | Tracking dimensions | Inventory owners |

    Then I should be redirected to the Inventory Owner page
    And the Inventory Owner page loads completely

    When I click the New button to create a new Inventory Owner

    And I fill in the Inventory Owner details with:
      | Field          | Value            |
      | Vendor account | <Vendor Account> |

    Then I save the Inventory Owner

    And I close the Inventory Owner page

    Examples:
      | Vendor Account |
      | 1002           |