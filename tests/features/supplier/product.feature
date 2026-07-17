#@product
#Feature: Create Products in Orkla Operations

 #   As a Product Management user
  #  I want to create new products in the system
   # So that I can manage and release products to legal entities

    # Background:
      #   Given I navigate to the Orkla dashboard

  #   Scenario Outline: Create products with different configurations
# 
  #       And I click on module icon
    #     And I click on Product information management
      #   And I click on products
        # Then I should be redirected to the Orkla UAT2 Product Management page
    #     And the product page loads completely

    #     When I click the New button to create a new product

      #   And I fill in the Product Creation section with:
          #   | Field       | Value         |
           #  | ProductType | <ProductType> |
           #  | ProductName | <ProductName> |
          #   | SearchName  | <SearchName>  |
          #   | Language    | <Language>    |
          #   | Unit        | <Unit>        |

    #     And I click OK to create the product

     #    And I fill in the Product Details section with:
         #    | Field             | Value              |
         #    | ProductScope      | <ProductScope>     |
          #   | OwnerLegalEntity  | <LegalEntity>      |
          #   | ProductOwnerGroup | <OwnerGroup>       |
         #    | ProductLifecycle  | <ProductLifecycle> |

      #   When I save the product record

      #   Then the product is created successfully

      #   When I click Release Products

     #    And I search for the product using:
        #     | Field      | Value        |
          #   | ItemNumber | <ItemNumber> |

       #  And I filter the company with:
         #    | Field   | Value     |
        #     | Company | <Company> |

       #  And I select the product for release
         #    | Field      | Value        |
          #   | ItemNumber | <ItemNumber> |
        # When I confirm the product release

      #   Then the product is released successfully to the selected company

       #  Examples:
         #    | ProductType | ProductName | SearchName | Language | Unit | ProductScope | LegalEntity | OwnerGroup    | ProductLifecycle | Company | ItemNumber |
           #  | Item              | UKOV788       | UKOV788       | en-GB      | kg    | Global             | OV01           | Tenbury Wells  | 20                       | OV01        | UKOV788      |
