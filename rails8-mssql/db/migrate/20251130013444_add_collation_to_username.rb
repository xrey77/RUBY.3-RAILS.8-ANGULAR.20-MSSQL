class AddCollationToUsername < ActiveRecord::Migration[8.1]
    def change
      reversible do |dir|
        dir.up do
          execute <<-SQL
            DROP INDEX index_users_on_username ON dbo.users;          
            ALTER TABLE dbo.users DROP COLUMN username;
            ALTER TABLE dbo.users ADD username NVARCHAR(255) COLLATE SQL_Latin1_General_CP1_CS_AS NOT NULL;
            CREATE INDEX index_users_on_username ON dbo.users (username);          
          SQL
        end
  
        dir.down do
          execute <<-SQL
            ALTER TABLE dbo.users 
            ALTER COLUMN username NVARCHAR(255); 
          SQL
        end
      end
    end
  end
