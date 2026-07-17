@tradeagreement15
Feature: Create Trade Agreement Supplier and EU Customer

    As a Trade Agreement Supplier and EU Customer
    I want to Create a Trade Agreement
    So that the order can be confirmed, picked, and posted successfully

    Background:
        Given I navigate to the Orkla Trade Agreement Supplier and EU Customer dashboard

    Scenario Outline: Create and Process Trade Agreement Supplier and EU Customer

        When I open the Trade Agreement Supplier and EU Customer page
        And I fill Item Number and apply
            | Field       | Value         |
            | Item Number | <Item Number> |

        And I click on new button
        And I create a new Trade Agreement
            | Field       | Value         |
            | Name        | <Name>        |
            | Description | <Description> |

        And I click On Line button
        And I fill Journal line with
            | Field              | Value                |
            | Party Code Type    | <Party Code Type>    |
            | Account Section    | <Account Section>    |
            | Product Code Type  | <Product Code Type>  |
            | Item Relation      | <Item Relation>      |
            | Amount in Currency | <Amount in Currency> |
            | Currency           | <Currency>           |

        And I click on Details tab fill with
            | Field     | Value       |
            | From Date | <From Date> |
            | To Date   | <To Date>   |
        And I save the Trade Agreement detail
        And I click on Post button and OK
        And I click on Show Lookup button
            | Field | Value  |
            | Show  | <Show> |

        And I click on price discount journal button and click on Apply
            | Field          | Value             |
            | Price discount | <Price discount > |

        Then the Trade Agreement Supplier and EU Customer should be processed successfully

        Examples:
            | Item Number | Name      | Description   | Party Code Type | Account Section | Product Code Type | Item Relation | Amount in Currency | Currency | From Date  | To Date    | Show   | Price discount |
            | UKOV0001    | PriceList | Purchase Price list  | Table           | C0263            | Table             |          | 10                 | GBP      | 10/28/2024 | 12/31/2024 | Posted | OV01-003901    |