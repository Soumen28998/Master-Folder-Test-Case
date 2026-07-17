@tradeagreement17
Feature: Create Trade Agreement

    As a Sales User
    I want to Create a Trade Agreement
    So that the order can be confirmed, picked, and posted successfully

    Background:
        Given I navigate to the Orkla Trade Agreement dashboard

    Scenario Outline: Create and Process Trade Agreement

        When I open the Trade Agreement page
        And I create a new Trade Agreement and save
            | Field       | Value         |
            | Name        | <Name>        |
            | Description | <Description> |

        And I click on Line button
        And I fill Journal line with:
            | Field              | Value                |
            | Party Code Type    | <Party Code Type>    |
            | Account Section    | <Account Section>    |
            | Product Code Type  | <Product Code Type>  |
            | Item Relation      | <Item Relation>      |
            | Amount in Currency | <Amount in Currency> |
            | Currency           | <Currency>           |

        And I click on Details tab fill with:
            | Field     | Value       |
            | From Date | <From Date> |
            | To Date   | <To Date>   |
        And I save the Trade Agreement details
        And I click on Post button and then OK
        And I click on Show lookup button
            | Field | Value  |
            | Show  | <Show> |

        And I click on price discount journal button and then click on Apply
            | Field          | Value             |
            | Price discount | <Price discount > |

        Then the Trade Agreement should be processed successfully

        Examples:
            | Name | Description | Party Code Type | Account Section | Product Code Type | Item Relation | Amount in Currency | Currency | From Date | To Date | Show | Price discount |
            | PriceList | SB April 2024 | Table | C0263  | Table |  | 10 | GBP | 10/28/2024 | 12/31/2024 | Posted | OV01-003901 |