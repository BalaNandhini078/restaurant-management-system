<html>
   <head>
      <title>summa</title>
   </head>
   <body>
     <form method="post">
	    <label>search</label>
		<input type="text" name="search">
		<input type="submit" name="submit">
	 </form>
    
   </body>
   
</html>


<?php
    $con=new PDO("mysql:host=localhost;dbname=search",'root','');
   echo"<h3> muruga </h3>";
   if(isset($_post['submit']))
   {
	   $str=$_POST['search'];
	   $ath=$con->prepare("SELECT * FROM 'img' where name='$str'");
	   
	   $sth->setFetchMode(PDO::FETCH_OBJ);
	   $sth->execute();
	   
	   if($row=$sth->fetch())
	   {
		   ?>
		   <br><br>
		   <table>
		       <tr>
			      <th>Dish</th>
				  <th>Combination</th>
				</tr>
				<tr>
				   <td><?php echo $row->name; ?></td>
				   <td><?php echo $row->combination; ?></td>
				</tr>
		   
		   </table>
   <?php
	   }
	   
	   else{
	   echo "name dose not exist ";}
	   }
	
   ?>